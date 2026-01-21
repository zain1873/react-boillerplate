const CourseCard = ({ course }) => (
  <div className="bg-white shadow rounded p-4">
    <img
      src={course.image}
      alt={course.title}
      className="h-40 w-full object-cover rounded"
    />
    <h2 className="text-xl font-semibold mt-3">{course.title}</h2>
    <p className="text-gray-600 mt-2">{course.description}</p>
  </div>
);

export default CourseCard;