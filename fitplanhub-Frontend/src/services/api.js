const MOCK_DELAY = 600;

const INITIAL_PLANS = [
  { id: 1, trainerId: 101, trainerName: 'Alex Fit', title: '30-Day Shred', description: 'High intensity interval training to burn fat fast.', price: 29.99, duration: 30, difficulty: 'Advanced', subscribers: 120 },
  { id: 2, trainerId: 102, trainerName: 'Sarah Yoga', title: 'Morning Mobility', description: 'Start your day with calm and flexibility.', price: 15.00, duration: 14, difficulty: 'Beginner', subscribers: 85 },
  { id: 3, trainerId: 101, trainerName: 'Alex Fit', title: 'Muscle Builder', description: 'Hypertrophy focused workout plan.', price: 49.99, duration: 60, difficulty: 'Intermediate', subscribers: 200 },
];

const INITIAL_USERS = [
  { id: 101, name: 'Alex Fit', email: 'alex@fit.com', password: 'password', role: 'trainer', bio: 'Certified HIIT specialist helping you shred fat.', followers: [201] },
  { id: 102, name: 'Sarah Yoga', email: 'sarah@yoga.com', password: 'password', role: 'trainer', bio: 'Yoga alliance certified instructor.', followers: [] },
  { id: 201, name: 'John Doe', email: 'john@user.com', password: 'password', role: 'user', subscriptions: [2], following: [101] },
];

const apiService = {
  login: async (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('fp_users')) || INITIAL_USERS;
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          const token = `fake-jwt-token-${user.id}`;
          localStorage.setItem('token', token);
          localStorage.setItem('role', user.role);
          resolve({ token, user });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, MOCK_DELAY);
    });
  },

  signup: async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('fp_users')) || INITIAL_USERS;
        const newUser = { ...userData, id: Date.now(), subscriptions: [], following: [], followers: [], bio: '' };
        users.push(newUser);
        localStorage.setItem('fp_users', JSON.stringify(users));
        
        const token = `fake-jwt-token-${newUser.id}`;
        localStorage.setItem('token', token);
        localStorage.setItem('role', newUser.role);
        resolve({ token, user: newUser });
      }, MOCK_DELAY);
    });
  },

  getPlans: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const plans = JSON.parse(localStorage.getItem('fp_plans')) || INITIAL_PLANS;
        resolve(plans);
      }, MOCK_DELAY);
    });
  },

  getPlanById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const plans = JSON.parse(localStorage.getItem('fp_plans')) || INITIAL_PLANS;
        const plan = plans.find(p => p.id === parseInt(id));
        plan ? resolve(plan) : reject(new Error('Plan not found'));
      }, MOCK_DELAY);
    });
  },

  createPlan: async (planData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const plans = JSON.parse(localStorage.getItem('fp_plans')) || INITIAL_PLANS;
        const newPlan = { ...planData, id: Date.now(), subscribers: 0 };
        plans.push(newPlan);
        localStorage.setItem('fp_plans', JSON.stringify(plans));
        resolve(newPlan);
      }, MOCK_DELAY);
    });
  },

  deletePlan: async (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let plans = JSON.parse(localStorage.getItem('fp_plans')) || INITIAL_PLANS;
        plans = plans.filter(p => p.id !== id);
        localStorage.setItem('fp_plans', JSON.stringify(plans));
        resolve({ success: true });
      }, MOCK_DELAY);
    });
  },

  subscribe: async (userId, planId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('fp_users')) || INITIAL_USERS;
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1 && !users[userIndex].subscriptions.includes(planId)) {
          users[userIndex].subscriptions.push(planId);
          localStorage.setItem('fp_users', JSON.stringify(users));
          resolve(users[userIndex]);
        } else {
          resolve(users[userIndex]);
        }
      }, MOCK_DELAY);
    });
  },
  
  getUser: async (userId) => {
     return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('fp_users')) || INITIAL_USERS;
        const user = users.find(u => u.id === parseInt(userId));
        resolve(user);
      }, MOCK_DELAY);
    });
  },

  toggleFollow: async (followerId, trainerId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('fp_users')) || INITIAL_USERS;
        const followerIdx = users.findIndex(u => u.id === followerId);
        const trainerIdx = users.findIndex(u => u.id === trainerId);
        
        if (followerIdx > -1 && trainerIdx > -1) {
          const isFollowing = users[followerIdx].following.includes(trainerId);
          if (isFollowing) {
            users[followerIdx].following = users[followerIdx].following.filter(id => id !== trainerId);
            users[trainerIdx].followers = users[trainerIdx].followers.filter(id => id !== followerId);
          } else {
            users[followerIdx].following.push(trainerId);
            users[trainerIdx].followers.push(followerId);
          }
          localStorage.setItem('fp_users', JSON.stringify(users));
          resolve(users[followerIdx]);
        }
      }, MOCK_DELAY);
    });
  }
};

if (!localStorage.getItem('fp_users')) localStorage.setItem('fp_users', JSON.stringify(INITIAL_USERS));
if (!localStorage.getItem('fp_plans')) localStorage.setItem('fp_plans', JSON.stringify(INITIAL_PLANS));
export default apiService;