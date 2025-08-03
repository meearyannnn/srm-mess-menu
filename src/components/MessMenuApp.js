import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Coffee, Utensils, Cookie, ChefHat, Sparkles, Star } from 'lucide-react';

const MessMenuApp = () => {
  const [selectedDay, setSelectedDay] = useState('MONDAY');
  const [selectedMeal, setSelectedMeal] = useState('BREAKFAST');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const today = getCurrentDay();
    setSelectedDay(today);
  }, []);

  const menuData = {
    MONDAY: {
      BREAKFAST: "Sweet, Bread, Butter, Jam, Idly, Sambar, Spl Chutney, Poori, Aloo Dal Masala, Tea/Coffee/Milk, Boiled Egg, Banana",
      LUNCH: "Chappathi, Chapp Kasa, Jeera Pulao, Steamed Rice, Masala Sambar, Bagara Dal, Mix Veg Usili, Lemon Rasam, Pickle, Butter Milk, Fryums",
      SNACKS: "Pav Baiji, Tea/Coffee",
      DINNER: "Punjabi Paratha, Rajma Makkan Wala, Dosa, Idly Podi, Oil, Special Chutney, Steamed Rice, Vegetable Dal, Rasam, Pickle, Fryums, Veg Salad, **Mutton Gravy**"
    },
    TUESDAY: {
      BREAKFAST: "Bread, Butter, Jam, Ghee Pongal, Vadai, Veg Kosha, Coconut Chutney, Poha, Mint Chutney, Tea/Coffee/Milk, Masala Omlet",
      LUNCH: "Sweet, Poori, Mattar Ghughni, Variety Rice, Steamed Rice, Sambar, Dal Lasonl, Tomato Rasam, Gobi-65/Bhindi Jaipuri, Fryums, Butter Milk, Pickle",
      SNACKS: "Boiled Peanut/Black Channa, Sundal, Tea/Coffee",
      DINNER: "Chappathi, Mix veg Khurma, Fried Rice/Noodles, Manchurian Dry/Crispy Vegetable, Steamed Rice, Rasam, Dal Fry, Pickle, Fryums, Veg Salad, Milk, Spl Fruits, ***Chicken Gravy***"
    },
    WEDNESDAY: {
      BREAKFAST: "Bread, Butter, Jam, Dosa, Idly Podi, Oil, Arachivitta Sambar, Chutney, Chappathi, Aloo Bhaji, Aloo Podi Masala, Tea/Coffee/Milk, Banana",
      LUNCH: "Butter Roti, Aloo Palak, Peas Pulao, Dal Makhni, Kadai Vegetable, Steamed Rice, Drumstick Brinjal Sambar, Garlic Rasam, Pickle, Fryums, Butter Milk",
      SNACKS: "Veg Puff/Sweet Bun, Juice (or) Tea/Coffee",
      DINNER: "Chappathi, Steamed Rice, Dal Tadka, Chola Masala (Non-Veg)/Paneer Butter Masala, Rasam, Pickle, Fryums, Veg Salad, Milk, ***Chicken Gravy***"
    },
    THURSDAY: {
      BREAKFAST: "Bread, Butter, Jam, Chappathi, Aloo Meal Maker Kasa, Veg Semiya Kichadi, Coconut Chutney, Boiled Egg, Tea/Coffee/Milk",
      LUNCH: "Luchi, Kashmiri Dum Aloo, Onion Pulao, Steamed Rice, Mysore Dal Fry, Kadi Pakoda, Pepper Rasam, Poriyal, Pickle, Fryums, Butter Milk",
      SNACKS: "Pani Poori (or) Chunda Nasla, Tea/Coffee",
      DINNER: "Ghee Pulao/Kaji Pulao (Basmati Rice), Chappathi, Muttar Paneer, Steamed Rice, Dal Tadka, Rasam, Aloo Peanut Masala, Fryums, Pickle, Veg Salad, Milk, Ice Cream, ***Mutton Gravy***"
    },
    FRIDAY: {
      BREAKFAST: "Bread, Butter, Jam, Podi Dosa, Idly Podi, Oil, Chilli Sambar, Chutney, Chappathi, Muttar Masala, Tea/Coffee/Milk, Boiled Egg, Banana",
      LUNCH: "Dry Jamun/Bread Halwa, Veg Briyani, Mix Raitha, Bisebelebaath, Curd Rice, Steamed Rice, Tomato Rasam, Aloo Gobi Adaraki, Moongdal Tadka, Pickle Fryums",
      SNACKS: "Bonda/Vada Chutney, Tea/Coffee",
      DINNER: "Chole Bhatura, Steamed Rice, Tomato Dal, Samba Rava Upma, Coconut Chutney, Rasam, Cabbage Poriyal, Pickle, Fryums, Veg Salad, Milk, ***Chicken Gravy***"
    },
    SATURDAY: {
      BREAKFAST: "Bread, Butter, Jam, Chappathi, Veg Khurma, Iddiyam (Lemon or Masala), Coconut Chutney, Tea/Coffee/Milk, Boiled Egg",
      LUNCH: "Poori, Dal Aloo Masala, Veg Pulao, Steamed Rice, Punjabi Dal Tadka, Bhindi Do Pyasa, Kara Kuzhambu, Kootu, Jeera Rasam, Pickle, Special Fryums, Butter Milk",
      SNACKS: "Cake(or)Browni Tea/Coffee",
      DINNER: "Sweet, Malabar Paratha, Meal Maker Curry, Mix Vegetable Salad, Steamed Rice, Dal Makhni, Idly Podi, Oil, Chutney, Tiffen Sambar, Rasam, Pickle, Fryums, Veg Salad, Milk, Special Fruit, ***Fish Gravy***"
    },
    SUNDAY: {
      BREAKFAST: "Bread, Butter, Jam, Chole Poori, Veg Upma, Coconut Chutney, Tea/Coffee/Milk",
      LUNCH: "Chappathi, Chicken (Pepper/Kadal), Panneer Butter Masala (or) Kadai Panneer, Dal Dhardka, Mint Pulao, Steamed Rice, Garlic Rasam, Poriyal, Pickle, Fryums, Butter Milk, ***Chicken Gravy***",
      SNACKS: "Corn/Bajji Chutney, Tea/Coffee",
      DINNER: "Variety Stuffing Paratha, Curd, Steamed Rice, Hara Moong Dal Fry, Kathiandal Sambar, Poriyal, Rasam, Pickle, Fryums, Veg Salad, Milk, Ice Cream, ***Chicken Gravy***"
    }
  };

  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const meals = ['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER'];

  const getMealIcon = (meal) => {
    switch(meal) {
      case 'BREAKFAST': return <Coffee className="w-6 h-6" />;
      case 'LUNCH': return <Utensils className="w-6 h-6" />;
      case 'SNACKS': return <Cookie className="w-6 h-6" />;
      case 'DINNER': return <ChefHat className="w-6 h-6" />;
      default: return <Utensils className="w-6 h-6" />;
    }
  };

  const getMealColor = (meal) => {
    switch(meal) {
      case 'BREAKFAST': return 'from-amber-400 to-orange-500';
      case 'LUNCH': return 'from-emerald-400 to-teal-500';
      case 'SNACKS': return 'from-purple-400 to-pink-500';
      case 'DINNER': return 'from-blue-400 to-indigo-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getCurrentDay = () => {
    const today = new Date();
    const dayIndex = today.getDay();
    const dayNames = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
    return dayNames[dayIndex];
  };

  const formatMenuItems = (menuText) => {
    const items = menuText.split(',');
    return items.map((item, index) => {
      const trimmedItem = item.trim();
      const isSpecial = trimmedItem.includes('**') || trimmedItem.includes('***');
      
      return (
        <div key={index} className={`group relative ${isSpecial ? 'order-first' : ''}`}>
          <div className={`
            inline-flex items-center px-4 py-2 m-1 rounded-2xl text-sm font-medium
            transition-all duration-500 cursor-pointer transform hover:rotate-1 hover:-translate-y-1
            ${isSpecial 
              ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white shadow-lg hover:shadow-2xl hover:scale-110 animate-pulse' 
              : 'bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-200 hover:bg-white hover:shadow-xl hover:border-gray-300 hover:scale-105'
            }
          `}>
            {isSpecial && <Star className="w-3 h-3 mr-1 animate-spin" />}
            {trimmedItem.replace(/\*+/g, '')}
          </div>
          {isSpecial && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
          )}
        </div>
      );
    });
  };

  const todayHighlight = getCurrentDay();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced animated background with food elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating food emojis */}
        <div className="absolute top-20 left-10 text-6xl animate-bounce" style={{animationDelay: '0s', animationDuration: '3s'}}>🍛</div>
        <div className="absolute top-40 right-20 text-5xl animate-bounce" style={{animationDelay: '1s', animationDuration: '4s'}}>🍜</div>
        <div className="absolute bottom-32 left-20 text-7xl animate-bounce" style={{animationDelay: '2s', animationDuration: '3.5s'}}>🥘</div>
        <div className="absolute bottom-20 right-32 text-6xl animate-bounce" style={{animationDelay: '0.5s', animationDuration: '4.5s'}}>🍝</div>
        <div className="absolute top-60 left-1/3 text-5xl animate-bounce" style={{animationDelay: '1.5s', animationDuration: '3.8s'}}>🍚</div>
        <div className="absolute top-80 right-1/4 text-6xl animate-bounce" style={{animationDelay: '2.5s', animationDuration: '3.2s'}}>🥗</div>
        <div className="absolute bottom-60 left-1/2 text-5xl animate-bounce" style={{animationDelay: '1.8s', animationDuration: '4.2s'}}>🍲</div>
        <div className="absolute top-1/3 right-10 text-7xl animate-bounce" style={{animationDelay: '0.8s', animationDuration: '3.7s'}}>🫓</div>
        <div className="absolute bottom-1/3 left-16 text-6xl animate-bounce" style={{animationDelay: '2.2s', animationDuration: '4.8s'}}>🍛</div>
        <div className="absolute top-1/2 left-8 text-5xl animate-bounce" style={{animationDelay: '1.2s', animationDuration: '3.3s'}}>☕</div>
        
        {/* Gradient orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Floating food patterns */}
        <div className="absolute top-16 left-1/4 w-4 h-4 bg-yellow-400/60 rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-32 right-1/3 w-3 h-3 bg-orange-400/60 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-48 left-1/3 w-5 h-5 bg-green-400/60 rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-24 right-1/4 w-4 h-4 bg-pink-400/60 rounded-full animate-ping" style={{animationDelay: '1.5s'}}></div>
      </div>

      <div className={`relative z-10 max-w-7xl mx-auto p-6 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-6 shadow-2xl animate-pulse hover:animate-spin transition-all duration-300">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-black bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4 animate-pulse">
            SRM IST Hostel
          </h1>
          <p className="text-2xl text-gray-300 font-light mb-6">Mess Menu Experience</p>
          <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
            <Calendar className="w-5 h-5 mr-3 text-purple-300 animate-pulse" />
            <span className="text-white font-medium">Today is {todayHighlight}</span>
          </div>
        </div>

        {/* Day Selector */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Choose Your Day</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {days.map((day, index) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`
                  relative px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-500 transform
                  hover:rotate-3 hover:-translate-y-2 hover:shadow-2xl
                  ${selectedDay === day
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl scale-110 animate-pulse'
                    : day === todayHighlight
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg hover:shadow-xl hover:scale-110 animate-bounce'
                    : 'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 hover:border-white/40 hover:scale-110'
                  }
                `}
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animationDuration: selectedDay === day ? '2s' : day === todayHighlight ? '3s' : 'none'
                }}
              >
                {day.slice(0, 3)}
                {day === todayHighlight && (
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
                )}
                {selectedDay === day && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent animate-pulse"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Meal Selector */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Select Meal Time</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {meals.map((meal, index) => (
              <button
                key={meal}
                onClick={() => setSelectedMeal(meal)}
                className={`
                  group relative p-6 rounded-3xl transition-all duration-700 transform 
                  hover:scale-110 hover:rotate-6 hover:-translate-y-3 hover:shadow-2xl
                  ${selectedMeal === meal
                    ? `bg-gradient-to-br ${getMealColor(meal)} shadow-2xl scale-105 animate-pulse`
                    : 'bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20'
                  }
                `}
                style={{ 
                  animationDelay: `${index * 150}ms`,
                  animationDuration: selectedMeal === meal ? '2s' : 'none'
                }}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className={`
                    p-4 rounded-2xl transition-all duration-500 transform group-hover:rotate-12 group-hover:scale-110
                    ${selectedMeal === meal ? 'bg-white/20 animate-bounce' : 'bg-white/10 group-hover:bg-white/20'}
                  `}>
                    {getMealIcon(meal)}
                  </div>
                  <span className="font-bold text-white text-lg group-hover:scale-110 transition-transform duration-300">{meal}</span>
                </div>
                {selectedMeal === meal && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent animate-pulse"></div>
                )}
                <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              </button>
            ))}
          </div>
        </div>

        {/* Menu Display */}
        <div className="bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl p-8 mb-12 hover:bg-white/15 transition-all duration-500 transform hover:scale-105">
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-4 mb-4">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${getMealColor(selectedMeal)} animate-pulse hover:animate-spin transition-all duration-300`}>
                {getMealIcon(selectedMeal)}
              </div>
              <div>
                <h3 className="text-4xl font-black text-white mb-2 animate-pulse">
                  {selectedDay}
                </h3>
                <p className="text-xl text-gray-300 font-light">{selectedMeal}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/5 to-white/10 rounded-2xl p-8 border border-white/10 hover:from-white/10 hover:to-white/15 transition-all duration-500">
            <div className="flex flex-wrap justify-center items-start">
              {formatMenuItems(menuData[selectedDay][selectedMeal])}
            </div>
          </div>
        </div>

        {/* Today's Quick Menu */}
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 backdrop-blur-2xl rounded-3xl border border-emerald-300/30 p-8 mb-8 hover:from-emerald-500/30 hover:to-teal-500/30 transition-all duration-500 transform hover:scale-105">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-black text-white mb-2 flex items-center justify-center">
              <Sparkles className="w-8 h-8 mr-3 text-emerald-400 animate-spin" />
              Today's Menu Preview
              <Sparkles className="w-8 h-8 ml-3 text-emerald-400 animate-spin" />
            </h3>
            <p className="text-emerald-200 text-lg animate-pulse">{todayHighlight}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {meals.map((meal, index) => (
              <div 
                key={meal} 
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-110 hover:rotate-2 hover:-translate-y-2"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${getMealColor(meal)} mr-3 animate-pulse hover:animate-bounce transition-all duration-300`}>
                    {getMealIcon(meal)}
                  </div>
                  <h4 className="font-bold text-white text-lg hover:scale-110 transition-transform duration-300">{meal}</h4>
                </div>
                <div className="text-gray-300 text-sm leading-relaxed">
                  {menuData[todayHighlight][meal].split(',').slice(0, 4).map(item => item.trim()).join(' • ')}
                  {menuData[todayHighlight][meal].split(',').length > 4 && ' • ...'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Notes */}
        <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-2xl rounded-2xl border border-amber-300/30 p-6 hover:from-amber-500/30 hover:to-orange-500/30 transition-all duration-500 transform hover:scale-105">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-amber-500/30 rounded-xl animate-pulse hover:animate-bounce transition-all duration-300">
              <Star className="w-6 h-6 text-amber-300" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white text-lg mb-2 hover:scale-105 transition-transform duration-300">Special Notes</h4>
              <p className="text-amber-100 text-sm leading-relaxed mb-2">
                Special Items (Chicken, Egg, Fruits, Ice Cream, Sweet) are limited & Menu is planned based on 
                availability of seasonal vegetables & planned by Mess Management from time to time.
              </p>
              <p className="text-amber-200 text-xs">
                Monthly Twice (2nd & 4th Wednesday) - Special Chicken Biryani & Paneer Biryani
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessMenuApp;