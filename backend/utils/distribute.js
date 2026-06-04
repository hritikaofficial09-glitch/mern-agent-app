exports.distributeTasks = (items, agents) => {
  const result = {};
  agents.forEach(a => (result[a._id] = []));

  items.forEach((item, index) => {
    const agent = agents[index % agents.length];
    result[agent._id].push(item);
  });

  return result;
};