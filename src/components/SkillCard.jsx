

const SkillCard = ({ skill }) => {
  console.log(skill);
  return (
    <>
      <div className="bg-primary flex items-center justify-center gap-5 flex-col p-4 rounded-3xl group cursor-pointer">
        <img
          src={skill.image}
          alt={skill.name}
          className="h-20 md:h-40 object-contain px-3 md:px-5 filter lg:grayscale group-hover:grayscale-0 transition duration-500"
        />
        <h4 className="md:text-xl font-semibold font-chakra group-hover:text-secondary transition duration-500">
          {skill.name}
        </h4>
      </div>
    </>
  );
};

export default SkillCard