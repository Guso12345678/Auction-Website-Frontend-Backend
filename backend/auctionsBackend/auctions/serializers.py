from rest_framework import serializers
from .models import Category, Auction, Bid

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'

class AuctionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Auction
        fields = ['id', 'title', 'description', 'image', 'start_date', 'end_date', 
                  'starting_price', 'stock', 'rating', 'category', 'brand']

class AuctionMiniSerializer(serializers.ModelSerializer):
    class Meta:
        model = Auction
        fields = ['id', 'title', 'image']

class BidSerializer(serializers.ModelSerializer):
    subasta = AuctionMiniSerializer(read_only=True)
    bidder = serializers.StringRelatedField(read_only=True)
    class Meta:
        model = Bid
        fields = ['id', 'subasta', 'cantidad', 'fecha', 'bidder']