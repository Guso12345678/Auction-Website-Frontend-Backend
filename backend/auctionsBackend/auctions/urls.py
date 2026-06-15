# auctions/urls.py
from django.urls import path
from .views import (
    AuctionListCreateView, AuctionDetailView,
    CategoryListCreateView, CategoryDetailView,
    BidListCreateView, BidDetailView
)

urlpatterns = [
    path('', AuctionListCreateView.as_view(), name='auction-list-create'),
    path('<int:id_auction>/', AuctionDetailView.as_view(), name='auction-detail'),

    path('categories/', CategoryListCreateView.as_view(), name='category-list-create'),
    path('categories/<int:id_category>/', CategoryDetailView.as_view(), name='category-detail'),

    path('<int:id_auction>/bids/', BidListCreateView.as_view(), name='bid-list-create'),
    path('<int:id_auction>/bids/<int:id_Bid>/', BidDetailView.as_view(), name='bid-detail'),
]