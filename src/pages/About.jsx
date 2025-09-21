import React from 'react';
import { FaBook, FaUsers, FaTrophy, FaCalendarAlt, FaQuoteLeft } from 'react-icons/fa';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">About GCET Literary Club</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Fostering creativity and literary excellence since 2010
        </p>
      </div>
      
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
        <p>
          The GCET Literary Club is a vibrant community of writers, poets, and literature enthusiasts at Ghanshyamdas Saraf College of Engineering and Technology. Our mission is to provide a platform for students to express their creativity, share their literary works, and engage in meaningful discussions about literature and writing.
        </p>
        
        <p>
          Founded in 2010, the club has grown into one of the most active student organizations at GCET, organizing regular events, workshops, and competitions that celebrate the written word in all its forms.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="card p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
            <FaBook className="text-primary-600 dark:text-primary-400 text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Our Mission</h3>
          <p className="text-gray-600 dark:text-gray-400">
            To nurture literary talent and foster a love for literature among students through creative expression and intellectual discourse.
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
            <FaUsers className="text-primary-600 dark:text-primary-400 text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Our Community</h3>
          <p className="text-gray-600 dark:text-gray-400">
            A diverse group of students, faculty, and alumni united by their passion for literature and creative writing.
          </p>
        </div>
        
        <div className="card p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mx-auto mb-4">
            <FaTrophy className="text-primary-600 dark:text-primary-400 text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Achievements</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Recognized at regional and national levels for excellence in literary competitions and publications.
          </p>
        </div>
      </div>
      
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-6">What We Do</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full mr-4">
              <FaBook className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Literary Blog</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Our online platform where members publish their creative works, including poetry, short stories, essays, and literary analyses.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full mr-4">
              <FaCalendarAlt className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Events & Workshops</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Regular events including poetry slams, book discussions, writing workshops, and interactions with established authors.
              </p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-full mr-4">
              <FaTrophy className="text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Competitions</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Annual literary competitions that recognize and reward exceptional writing talent among students.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card p-8 mb-12">
        <h2 className="text-3xl font-bold mb-6">Join Us</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
          Whether you're an aspiring writer, a literature enthusiast, or someone who simply appreciates the power of words, the GCET Literary Club welcomes you. We believe that everyone has a story to tell, and we're here to help you tell it.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="/register" className="btn btn-primary">Become a Member</a>
          <a href="/contact" className="btn btn-outline">Contact Us</a>
        </div>
      </div>
      
      <div className="bg-gray-100 dark:bg-dark-200 rounded-xl p-8">
        <div className="max-w-2xl mx-auto text-center">
          <FaQuoteLeft className="text-primary-600 text-4xl mx-auto mb-4" />
          <p className="text-lg italic mb-4 text-gray-700 dark:text-gray-300">
            "Literature is the art of discovering something extraordinary about ordinary people, and saying with ordinary words something extraordinary."
          </p>
          <p className="font-bold">- Boris Pasternak</p>
        </div>
      </div>
    </div>
  );
};

export default About;