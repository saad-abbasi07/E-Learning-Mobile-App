import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get('window');

const categories = [
  { name: "Development", icon: "code" },
  { name: "Design", icon: "color-palette" },
  { name: "Business", icon: "business" },
  { name: "Marketing", icon: "megaphone" },
  { name: "Language", icon: "language" },
  { name: "Personal Growth", icon: "trending-up" },
];

// Placeholder images from Picsum Photos
const PLACEHOLDER_IMAGES = {
  react: 'https://picsum.photos/300/200?random=1',
  python: 'https://picsum.photos/300/200?random=2',
  design: 'https://picsum.photos/300/200?random=3',
  js: 'https://picsum.photos/300/200?random=4',
  mobile: 'https://picsum.photos/300/200?random=5',
  instructor1: 'https://i.pravatar.cc/150?img=1',
  instructor2: 'https://i.pravatar.cc/150?img=2',
  instructor3: 'https://i.pravatar.cc/150?img=3',
};

const popularCourses = [
  { 
    title: "Learn React Native", 
    instructor: "Jane Smith",
    rating: 4.8,
    students: "12.5k",
    image: { uri: PLACEHOLDER_IMAGES.react }
  },
  { 
    title: "Python Programming", 
    instructor: "John Doe",
    rating: 4.7,
    students: "8.2k",
    image: { uri: PLACEHOLDER_IMAGES.python }
  },
  { 
    title: "UI/UX Design Basics", 
    instructor: "Alex Johnson",
    rating: 4.9,
    students: "15.1k",
    image: { uri: PLACEHOLDER_IMAGES.design }
  },
];

const featuredCourses = [
  {
    title: "Advanced JavaScript",
    instructor: "Sarah Williams",
    duration: "8 hours",
    lessons: 42,
    image: { uri: PLACEHOLDER_IMAGES.js }
  },
  {
    title: "Mobile App Design",
    instructor: "Mike Chen",
    duration: "6 hours",
    lessons: 35,
    image: { uri: PLACEHOLDER_IMAGES.mobile }
  },
];

const instructors = [
  { name: "Dr. Emily Parker", subject: "Data Science", students: "45.2k", image: { uri: PLACEHOLDER_IMAGES.instructor1 } },
  { name: "Prof. David Kim", subject: "Web Development", students: "38.7k", image: { uri: PLACEHOLDER_IMAGES.instructor2 } },
  { name: "Alex Morgan", subject: "Digital Marketing", students: "29.3k", image: { uri: PLACEHOLDER_IMAGES.instructor3 } },
];

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "App Developer",
    text: "The courses here transformed my career. The practical approach helped me land my dream job!",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "UI/UX Designer",
    text: "Amazing learning experience. The instructors are knowledgeable and the content is up-to-date.",
    rating: 5
  }
];

const CourseCard = ({ course, isFeatured = false }) => (
  <View style={[styles.courseCard, isFeatured && styles.featuredCard]}>
    <Image source={course.image} style={styles.courseImage} />
    <View style={styles.courseContent}>
      <Text style={styles.courseTitle}>{course.title}</Text>
      <Text style={styles.courseInstructor}>By {course.instructor}</Text>
      {course.rating && (
        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={16} color="#FFD700" />
          <Text style={styles.ratingText}>
            {course.rating} • {course.students} students
          </Text>
        </View>
      )}
      {course.lessons && (
        <Text style={styles.courseMeta}>
          {course.duration} • {course.lessons} lessons
        </Text>
      )}
    </View>
  </View>
);

const InstructorCard = ({ instructor }) => (
  <View style={styles.instructorCard}>
    <Image source={instructor.image} style={styles.instructorImage} />
    <Text style={styles.instructorName}>{instructor.name}</Text>
    <Text style={styles.instructorSubject}>{instructor.subject}</Text>
    <Text style={styles.instructorStudents}>👥 {instructor.students} students</Text>
  </View>
);

const TestimonialCard = ({ testimonial }) => (
  <View style={styles.testimonialCard}>
    <View style={styles.rating}>
      {[...Array(5)].map((_, i) => (
        <Ionicons 
          key={i} 
          name={i < testimonial.rating ? "star" : "star-outline"} 
          size={16} 
          color="#FFD700" 
        />
      ))}
    </View>
    <Text style={styles.testimonialText}>"{testimonial.text}"</Text>
    <Text style={styles.testimonialName}>{testimonial.name}</Text>
    <Text style={styles.testimonialRole}>{testimonial.role}</Text>
  </View>
);

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="What do you want to learn today?"
          value={search}
          onChangeText={setSearch}
          placeholderTextColor="#888"
        />
      </View>

      {/* Hero Section */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Learn New Skills Online</Text>
        <Text style={styles.heroSubtitle}>
          Build skills with courses, certificates, and degrees online from world-class universities and companies
        </Text>
        <Link href="/courses" style={styles.button}>
          <Text style={styles.buttonText}>Start Learning</Text>
        </Link>
      </View>

      {/* Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Browse Categories</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((cat, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryCard, 
                activeCategory === index ? styles.activeCategory : {}
              ]}
              onPress={() => setActiveCategory(index)}
            >
              <Ionicons 
                name={cat.icon as any} 
                size={24} 
                color={activeCategory === index ? '#7F56D9' : '#6B7280'} 
              />
              <Text style={[
                styles.categoryText, 
                activeCategory === index && styles.activeCategoryText
              ]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Courses</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.coursesContainer}
        >
          {featuredCourses.map((course, index) => (
            <CourseCard key={index} course={course} isFeatured />
          ))}
        </ScrollView>
      </View>

      {/* Popular Courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Courses</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.coursesContainer}
        >
          {popularCourses.map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </ScrollView>
      </View>

      {/* Top Instructors */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Top Instructors</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.instructorsContainer}
        >
          {instructors.map((instructor, index) => (
            <InstructorCard key={index} instructor={instructor} />
          ))}
        </ScrollView>
      </View>

      {/* Testimonials */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What Our Students Say</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.testimonialsContainer}
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </ScrollView>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaContainer}>
        <Text style={styles.ctaTitle}>Ready to start learning?</Text>
        <Text style={styles.ctaSubtitle}>Join thousands of students worldwide</Text>
        <Link href="/courses" style={[styles.button, styles.ctaButton]}>
          <Text style={styles.buttonText}>Explore All Courses</Text>
        </Link>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#111827',
  },
  hero: {
    backgroundColor: '#7F56D9',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 20,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: '#7F56D9',
    fontWeight: '600',
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  seeAll: {
    color: '#7F56D9',
    fontSize: 14,
    fontWeight: '500',
  },
  categoriesContainer: {
    paddingVertical: 8,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 120,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  activeCategory: {
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#7F56D9',
  },
  categoryText: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },
  activeCategoryText: {
    color: '#7F56D9',
    fontWeight: '600',
  },
  coursesContainer: {
    paddingVertical: 8,
  },
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: 240,
    marginRight: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  featuredCard: {
    width: 280,
  },
  courseImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#E5E7EB',
  },
  courseContent: {
    padding: 16,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  courseInstructor: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  courseMeta: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  instructorsContainer: {
    paddingVertical: 8,
  },
  instructorCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    width: 160,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  instructorImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E5E7EB',
    marginBottom: 12,
  },
  instructorName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 4,
  },
  instructorSubject: {
    fontSize: 12,
    color: '#7F56D9',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  instructorStudents: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  testimonialsContainer: {
    paddingVertical: 8,
  },
  testimonialCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginRight: 16,
    width: width * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  rating: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  testimonialText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 12,
    fontStyle: 'italic',
  },
  testimonialName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  testimonialRole: {
    fontSize: 12,
    color: '#6B7280',
  },
  ctaContainer: {
    backgroundColor: '#7F56D9',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
  },
  ctaTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  ctaSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    marginBottom: 20,
  },
  ctaButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
});
