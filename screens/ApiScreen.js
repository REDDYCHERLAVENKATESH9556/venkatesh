import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Image, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import axios from 'axios';
 
const numColumns = 2; 
const screenWidth = Dimensions.get('window').width;
 
const ApiScreen = () => {
  const [data, setData] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1); 
  const [loadingMore, setLoadingMore] = useState(false); 
  const [expandedIds, setExpandedIds] = useState(new Set());
 
  const fetchData = async (pageNum) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true); 
      }
 
const response = await axios.get(`https://dummyjson.com/products?limit=10&skip=${(pageNum - 1) * 10}`, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
 
      
      const items = pageNum === 1 ? response.data.products : [...data, ...response.data.products];
      setData(items);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };
 
  useEffect(() => {
    fetchData(page);
  }, [page]);
 
  const loadMoreItems = () => { if (!loadingMore){
    setPage(prevPage => prevPage + 1);}
  };
 
  const toggleDescription = (id) => {
    setExpandedIds((prevExpandedIds) => {
      const newExpandedIds = new Set(prevExpandedIds);
      if (newExpandedIds.has(id)) {
        newExpandedIds.delete(id);
      } else {
        newExpandedIds.add(id);
      }
      return newExpandedIds;
    });
  };
 
  const renderItem = ({ item }) => {
const isExpanded = expandedIds.has(item.id);
    return (
      <View style={styles.item}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <Text style={styles.title}>{item.title}</Text>
        <Text
          style={styles.description}
          numberOfLines={isExpanded ? 0 : 2}
        >
          {item.description}
        </Text>
<TouchableOpacity onPress={() => toggleDescription(item.id)}>
          <Text style={styles.showMore}>
            {isExpanded ? 'Show less' : 'Show more'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
 
  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  };
 
  if (loading && page === 1) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  
  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error: {error}</Text>
      </View>
    );
  }
 
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Popular Products</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
keyExtractor={(item) => item.id.toString()}
        numColumns={numColumns}
        onEndReached={loadMoreItems}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
    textAlign: 'left'
  },
  item: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 8,
    width: (screenWidth / numColumns) - 24,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  thumbnail: {
    width: '100%',
    height: 100,
    borderRadius: 8,
    marginBottom: 10
  },
  title: {
    fontSize: 16,
   fontFamily:'SofiaProBold',
    marginBottom: 5,
    color: '#000' 
  },
  description: {
    fontSize: 12,
    color: '#666'
  },
  showMore: {
    color: '#007BFF',
    marginTop: 5,
    fontSize: 12,
  },
  footer: {
    paddingVertical: 20,
  }
});
 
export default ApiScreen;
