import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";

const Tech = () => {
  return (
    <div className="flex flex-row flex-wrap justify-center gap-10">
      {technologies.map((technology) => (
        <div className="flex flex-col items-center" key={technology.name}>
          <img
            src={technology.icon}
            alt={technology.name}
            className="h-16 w-16 object-contain"
          />
          <span className="mt-2 text-sm text-white-100">{technology.name}</span>
        </div>
      ))}
    </div>
  );
};

export default SectionWrapper(Tech, "tech");
