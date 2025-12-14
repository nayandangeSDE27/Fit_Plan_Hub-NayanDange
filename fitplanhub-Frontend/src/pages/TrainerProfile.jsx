const TrainerProfile = ({ trainerId, user, setView, onFollowToggle }) => {
  const [trainer, setTrainer] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      const t = await apiService.getUser(parseInt(trainerId));
      setTrainer(t);
      const allPlans = await apiService.getPlans();
      setPlans(allPlans.filter(p => p.trainerId === parseInt(trainerId)));
      setLoading(false);
    };
    fetchTrainer();
  }, [trainerId]);

  if (loading) return <LoadingSpinner />;
  if (!trainer) return <div className="text-white text-center p-10">Trainer not found</div>;

  const isFollowing = user?.following?.includes(trainer.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <Button onClick={() => setView('feed')} variant="ghost" className="mb-6 pl-0">← Back to Feed</Button>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="p-8 text-center sticky top-24">
            <div className="w-32 h-32 rounded-full bg-gray-700 mx-auto mb-6 overflow-hidden border-4 border-[#f5a623]">
               <img src={`https://source.unsplash.com/random/200x200?portrait,${trainer.id}`} alt="Trainer" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-black text-white uppercase italic mb-2">{trainer.name}</h2>
            <p className="text-[#f5a623] text-sm uppercase font-bold tracking-widest mb-6">Elite Trainer</p>
            <p className="text-gray-400 mb-8 italic">"{trainer.bio || 'Training champions since 2020.'}"</p>
            
            <div className="flex justify-around text-center mb-8 border-t border-b border-[#44382e] py-4">
               <div>
                 <span className="block text-xl font-bold text-white">{trainer.followers?.length || 0}</span>
                 <span className="text-xs text-gray-500 uppercase">Followers</span>
               </div>
               <div>
                 <span className="block text-xl font-bold text-white">{plans.length}</span>
                 <span className="text-xs text-gray-500 uppercase">Plans</span>
               </div>
            </div>

            {user && user.id !== trainer.id && (
              <Button onClick={() => onFollowToggle(user.id, trainer.id)} variant={isFollowing ? 'secondary' : 'primary'} className="w-full">
                {isFollowing ? 'Unfollow' : 'Follow Trainer'}
              </Button>
            )}
          </Card>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold text-white mb-6 uppercase border-l-4 border-[#f5a623] pl-4">Available Programs</h3>
          <div className="space-y-4">
            {plans.map(plan => (
               <Card key={plan.id} className="p-6 hover:border-[#f5a623] cursor-pointer group">
                 <div className="flex justify-between items-start">
                   <div>
                     <h4 className="text-xl font-bold text-white mb-2 group-hover:text-[#f5a623] transition-colors">{plan.title}</h4>
                     <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                     <div className="flex gap-3">
                       <Badge>{plan.difficulty}</Badge>
                       <Badge color="blue">{plan.duration} Days</Badge>
                     </div>
                   </div>
                   <div className="text-right">
                     <span className="block text-2xl font-bold text-[#f5a623]">${plan.price}</span>
                   </div>
                 </div>
               </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TrainerProfile;