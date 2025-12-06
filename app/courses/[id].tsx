import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function CourseDetail() {
  const { id } = useLocalSearchParams();
  
  // Mock course data with images
  const courses = {
    '1': {
      id: '1',
      title: 'Learn React Native',
      instructor: 'John Doe',
      description: 'Master the fundamentals of React Native development and build cross-platform mobile applications with ease. Learn about components, state management, navigation, and more.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      lessons: 12,
      duration: '8 hours',
      rating: 4.8,
      students: 1245,
    },
    '2': {
      id: '2',
      title: 'Python Programming',
      instructor: 'Jane Smith',
      description: 'Start your journey with Python programming. Learn the basics of Python syntax, data structures, and object-oriented programming.',
      image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80',
      lessons: 15,
      duration: '10 hours',
      rating: 4.7,
      students: 980,
    },
    '3': {
      id: '3',
      title: 'UI/UX Design Basics',
      instructor: 'Alex Johnson',
      description: 'Learn the fundamentals of user interface and experience design. Understand design principles, wireframing, and prototyping.',
      image: 'https://images.unsplash.com/photo-1541462608143-67571c6738dd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      lessons: 8,
      duration: '6 hours',
      rating: 4.9,
      students: 1560,
    },
  };

  const course = courses[id as string] || {
    id,
    title: 'Course Not Found',
    instructor: 'Unknown',
    description: 'The requested course could not be found.',
    image: 'https://via.placeholder.com/400x200',
    lessons: 0,
    duration: '0 hours',
    rating: 0,
    students: 0,
  };

  return (
    <View style={styles.container}>
      <Image 
        source={{ uri: course.image }} 
        style={styles.courseImage}
        resizeMode="cover"
      />
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.instructor}>By {course.instructor}</Text>
        
        <View style={styles.metaContainer}>
          <Text style={styles.meta}>{course.lessons} Lessons</Text>
          <Text style={styles.meta}>•</Text>
          <Text style={styles.meta}>{course.duration}</Text>
          <Text style={styles.meta}>•</Text>
          <Text style={styles.meta}>{course.rating} ★</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About This Course</Text>
          <Text style={styles.description}>{course.description}</Text>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You'll Learn</Text>
          <View style={styles.learnItem}>
            <Text style={styles.learnText}>• Understand core concepts</Text>
          </View>
          <View style={styles.learnItem}>
            <Text style={styles.learnText}>• Build real-world applications</Text>
          </View>
          <View style={styles.learnItem}>
            <Text style={styles.learnText}>• Master key techniques</Text>
          </View>
        </View>
        
        <View style={styles.enrollButton}>
          <Text style={styles.enrollButtonText}>Enroll Now - $49.99</Text>
        </View>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  courseImage: {
    width: '100%',
    height: 250,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1E293B',
  },
  instructor: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 16,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  meta: {
    marginRight: 8,
    color: '#64748B',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1E293B',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#475569',
  },
  learnItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  learnText: {
    fontSize: 16,
    color: '#475569',
    marginLeft: 8,
  },
  enrollButton: {
    backgroundColor: '#7F56D9',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  enrollButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
