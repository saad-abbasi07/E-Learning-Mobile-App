import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const courses = [
  {
    id: 1,
    title: "Learn React Native",
    instructor: "Jane Smith",
    progress: 75,
    thumbnail: 'https://picsum.photos/300/200?random=1',
    category: 'Development',
    duration: '12 hours',
    lessons: 48,
    lastAccessed: '2 days ago'
  },
  {
    id: 2,
    title: "Python Programming",
    instructor: "John Doe",
    progress: 45,
    thumbnail: 'https://picsum.photos/300/200?random=2',
    category: 'Programming',
    duration: '10 hours',
    lessons: 42,
    lastAccessed: '1 week ago'
  },
  {
    id: 3,
    title: "UI/UX Design Basics",
    instructor: "Alex Johnson",
    progress: 90,
    thumbnail: 'https://picsum.photos/300/200?random=3',
    category: 'Design',
    duration: '8 hours',
    lessons: 35,
    lastAccessed: '3 days ago'
  },
  {
    id: 4,
    title: "Advanced JavaScript",
    instructor: "Sarah Williams",
    progress: 20,
    thumbnail: 'https://picsum.photos/300/200?random=4',
    category: 'Development',
    duration: '15 hours',
    lessons: 60,
    lastAccessed: 'Just now'
  },
  {
    id: 5,
    title: "Mobile App Design",
    instructor: "Mike Chen",
    progress: 5,
    thumbnail: 'https://picsum.photos/300/200?random=5',
    category: 'Design',
    duration: '14 hours',
    lessons: 52,
    lastAccessed: 'Not started'
  }
];

const categories = [
  { id: 'all', name: 'All Courses' },
  { id: 'in-progress', name: 'In Progress' },
  { id: 'completed', name: 'Completed' },
  { id: 'saved', name: 'Saved' },
];

export default function Courses() {
  const [activeCategory, setActiveCategory] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredCourses = courses.filter(course => {
    const matchesCategory = 
      activeCategory === 'all' || 
      (activeCategory === 'in-progress' && course.progress > 0 && course.progress < 100) ||
      (activeCategory === 'completed' && course.progress === 100);
    
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const getProgressColor = (progress: number) => {
    if (progress < 30) return '#F04438';
    if (progress < 70) return '#F79009';
    return '#12B76A';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Learning</Text>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#98A2B3" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search courses..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#98A2B3"
          />
        </View>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              activeCategory === category.id && styles.activeCategory
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <Text 
              style={[
                styles.categoryText,
                activeCategory === category.id && styles.activeCategoryText
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView 
        style={styles.coursesContainer}
        contentContainerStyle={styles.coursesContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredCourses.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            <Image 
              source={{ uri: course.thumbnail }} 
              style={styles.courseImage}
              resizeMode="cover"
            />
            <View style={styles.courseContent}>
              <View style={styles.courseHeader}>
                <Text style={styles.categoryBadge}>{course.category}</Text>
                <Ionicons name="ellipsis-vertical" size={18} color="#98A2B3" />
              </View>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.instructor}>By {course.instructor}</Text>
              
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: `${course.progress}%`,
                        backgroundColor: getProgressColor(course.progress)
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.progressText}>{course.progress}% complete</Text>
              </View>
              
              <View style={styles.courseMeta}>
                <Text style={styles.metaText}>
                  <Ionicons name="time-outline" size={14} color="#667085" /> {course.duration}
                </Text>
                <Text style={styles.metaText}>
                  <Ionicons name="book-outline" size={14} color="#667085" /> {course.lessons} lessons
                </Text>
              </View>
              
              <View style={styles.footer}>
                <Text style={styles.lastAccessed}>Last accessed: {course.lastAccessed}</Text>
                <TouchableOpacity style={styles.continueButton}>
                  <Text style={styles.continueButtonText}>
                    {course.progress > 0 ? 'Continue' : 'Start'}
                  </Text>
                  <Ionicons name="play" size={14} color="#7F56D9" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    padding: 16,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F4F7',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#101828',
    marginBottom: 16,
    marginTop: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 12,
    color: '#94A3B8',
  },
  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 15,
    color: '#1E293B',
    fontFamily: 'System',
    paddingVertical: 0,
  },
  categoriesContainer: {
    paddingTop: 0,
    paddingBottom: 2,
    paddingHorizontal: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  categoriesContent: {
    paddingRight: 16,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minWidth: 80,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeCategory: {
    backgroundColor: '#7F56D9',
    borderColor: '#7F56D9',
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#475569',
  },
  activeCategoryText: {
    color: '#FFFFFF',
  },
  coursesContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  coursesContent: {
    paddingTop: 2,
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 6,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  courseImage: {
    width: '100%',
    height: 100,
    backgroundColor: '#F8FAFC',
  },
  courseContent: {
    padding: 8,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryBadge: {
    backgroundColor: '#F0F9FF',
    color: '#0369A1',
    fontSize: 10,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
    lineHeight: 12,
  },
  courseTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginBottom: 2,
    lineHeight: 20,
  },
  instructor: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },
  progressContainer: {
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 3,
    marginBottom: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  courseMeta: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#64748B',
    marginRight: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  lastAccessed: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#F8F5FF',
    borderWidth: 1,
    borderColor: '#EDE9FE',
  },
  continueButtonText: {
    color: '#7C3AED',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 6,
  },
});
