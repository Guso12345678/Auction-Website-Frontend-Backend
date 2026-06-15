# auctions/views.py
from rest_framework import generics, status
from rest_framework.response import Response
from django.db.models import Q
from .models import Auction, Category, Bid
from .serializers import AuctionSerializer, CategorySerializer, BidSerializer
from rest_framework.permissions import IsAuthenticated, AllowAny


class AuctionListCreateView(generics.ListCreateAPIView):
    queryset = Auction.objects.all()
    serializer_class = AuctionSerializer
    #permission_classes = [IsAuthenticated]
    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]
        return [IsAuthenticated()]
    
    def get_queryset(self):
        queryset = Auction.objects.all()
        texto = self.request.query_params.get('texto', None)
        categoria = self.request.query_params.get('categoria', None)
        precio_min = self.request.query_params.get('precioMin', None)
        precio_max = self.request.query_params.get('precioMax', None)

        if texto:
            queryset = queryset.filter(
                Q(title__icontains=texto) | Q(description__icontains=texto)
            )
        if categoria:
            queryset = queryset.filter(category__id=categoria)
        if precio_min and precio_max:
            queryset = queryset.filter(
                starting_price__gte=precio_min,
                starting_price__lte=precio_max   
            )
        elif precio_max: 
            queryset = queryset.filter(starting_price__lte=precio_max)
        elif precio_min:  
            queryset = queryset.filter(starting_price__gte=precio_min)
        return queryset
    
    def perform_create(self, serializer):
        serializer.save(auctioneer=self.request.user)

    

class AuctionDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Auction.objects.all()
    serializer_class = AuctionSerializer
    lookup_url_kwarg = 'id_auction'

class CategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer

class CategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_url_kwarg = 'id_category'

class BidListCreateView(generics.ListCreateAPIView):
    serializer_class = BidSerializer

    def get_queryset(self):
        id_auction = self.kwargs['id_auction']
        return Bid.objects.filter(auction_id=id_auction)

    def perform_create(self, serializer):
        id_auction = self.kwargs['id_auction']
        auction = Auction.objects.get(id=id_auction)
        serializer.save(subasta=auction, bidder=self.request.user)

class BidDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = BidSerializer
    lookup_url_kwarg = 'id_Bid'

    def get_queryset(self):
        id_auction = self.kwargs['id_auction']
        return Bid.objects.filter(auction_id=id_auction) 