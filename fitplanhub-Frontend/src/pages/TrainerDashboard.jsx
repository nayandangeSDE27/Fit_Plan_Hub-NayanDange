const TrainerDashboard = ({ user }) => {
  const [plans, setPlans] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPlan, setCurrentPlan] = useState({ title: '', description: '', price: '', duration: '', difficulty: 'Beginner' });

  useEffect(() => {
    loadPlans();
  }, [user]);

  const loadPlans = async () => {
    const allPlans = await apiService.getPlans();
    setPlans(allPlans.filter(p => p.trainerId === user.id));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!currentPlan.title || !currentPlan.price) return;
    
    await apiService.createPlan({
      ...currentPlan,
      trainerId: user.id,
      trainerName: user.name,
      price: parseFloat(currentPlan.price),
      duration: parseInt(currentPlan.duration)
    });
    
    setIsEditing(false);
    setCurrentPlan({ title: '', description: '', price: '', duration: '', difficulty: 'Beginner' });
    loadPlans();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this plan?')) {
      await apiService.deletePlan(id);
      loadPlans();
    }
  };

  const totalSubscribers = plans.reduce((acc, plan) => acc + (plan.subscribers || 0), 0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-black text-white uppercase italic">Trainer Dashboard</h2>
          <p className="text-gray-400">Manage your empire</p>
        </div>
        <Button onClick={() => setIsEditing(!isEditing)} variant="primary">
          {isEditing ? 'Cancel' : <><Plus size={18} /> Create New Plan</>}
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        <Card className="p-6 border-l-4 border-l-[#f5a623]">
          <p className="text-gray-400 text-xs uppercase font-bold">Total Plans</p>
          <p className="text-3xl font-black text-white">{plans.length}</p>
        </Card>
        <Card className="p-6 border-l-4 border-l-[#f5a623]">
          <p className="text-gray-400 text-xs uppercase font-bold">Total Subscribers</p>
          <p className="text-3xl font-black text-white">{totalSubscribers}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        {isEditing && (
          <div className="lg:col-span-1">
            <Card className="p-6 border-[#f5a623]">
              <h3 className="font-bold text-lg mb-6 text-white uppercase">New Plan Details</h3>
              <form onSubmit={handleSave}>
                <Input label="Plan Title" type="text" value={currentPlan.title} onChange={e => setCurrentPlan({...currentPlan, title: e.target.value})} required />
                <Input label="Description" as="textarea" value={currentPlan.description} onChange={e => setCurrentPlan({...currentPlan, description: e.target.value})} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Price ($)" type="number" value={currentPlan.price} onChange={e => setCurrentPlan({...currentPlan, price: e.target.value})} required />
                  <Input label="Duration (Days)" type="number" value={currentPlan.duration} onChange={e => setCurrentPlan({...currentPlan, duration: e.target.value})} required />
                </div>
                <div className="mb-6">
                  <label className="block text-xs font-bold text-[#f5a623] uppercase tracking-wider mb-2">Difficulty</label>
                  <select 
                    value={currentPlan.difficulty}
                    onChange={e => setCurrentPlan({...currentPlan, difficulty: e.target.value})}
                    className={`w-full px-4 py-3 ${THEME.inputBg} border border-[#44382e] rounded-lg text-white focus:outline-none focus:border-[#f5a623]`}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Elite">Elite</option>
                  </select>
                </div>
                <Button type="submit" className="w-full">Publish Plan</Button>
              </form>
            </Card>
          </div>
        )}

        {/* List Section */}
        <div className={`lg:col-span-${isEditing ? '2' : '3'}`}>
          <div className="space-y-4">
            {plans.length === 0 ? (
              <div className="text-center py-20 bg-[#2b241c] rounded-xl border border-dashed border-[#44382e]">
                <p className="text-gray-500">You haven't created any plans yet.</p>
              </div>
            ) : (
              plans.map(plan => (
                <Card key={plan.id} className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-bold text-xl text-white">{plan.title}</h3>
                      <Badge color="orange">{plan.difficulty}</Badge>
                    </div>
                    <p className="text-sm text-gray-400 mb-2 max-w-xl">{plan.description}</p>
                    <div className="flex gap-4 text-xs text-gray-500 uppercase font-bold">
                       <span>{plan.duration} Days</span>
                       <span>${plan.price}</span>
                       <span>{plan.subscribers || 0} Sales</span>
                    </div>
                  </div>
                  <Button onClick={() => handleDelete(plan.id)} variant="ghost" className="text-red-500 hover:text-red-400 hover:bg-red-500/10 self-end md:self-center">
                    <Trash2 size={20} />
                  </Button>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default TrainerDashboard;