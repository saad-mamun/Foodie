import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import Image from "next/image";
import BasicRating from "@/lib/page";

const Home = () => {
    const menuData = [
      { title: "Main Dish", description: "86 dishes", image: "/image/o.png" },
      {
        title: "Break Fast",
        description: "12 break fast",
        image: "/image/t.png",
      },
      { title: "Dessert", description: "48 dessert", image: "/image/tt.png" },
      { title: "Browse All", description: "255 Items", image: "/image/four.png" },
    ];

  return (
    <main className="bg-[#F5F5F5]">
      <section className="container mx-auto px-2 lg:px-4  ">
        <div className="lg:px-10 flex flex-col md:flex-row items-center justify-between gap-10 mt-20">
          {/* left part */}
          <div className="space-y-4">
            <h1 className="text-bold text-black text-[62px] w-[592px]">
              Dive into Delights Of Delectable
              <span className="text-[#39DB4A]">Food</span>
            </h1>
            <p className=" text-[#4A4A4A] text-sm md:text-lg lg:text-[26px] mt-4 w-[569px] font-medium">
              Where Each Plate Weaves a Story of Culinary Mastery and Passionate
              Craftsmanship
            </p>
            <div className="flex flex-row gap-5 ">
              <button className="text-white text-xl bg-[#39DB4A] px-7 py-3 rounded-full font-medium">
                Order Now
              </button>
              <button className="space-x-5 en-200 px-3">
                <span className="text-black text-xl"> Watch Video</span>
                <PlayArrowIcon className="text-black text-2xl " />
              </button>
            </div>
          </div>
          {/* right part */}
          <div className="relative bg-green-400 rounded-full h-[500px]">
            <Image
              src="/image/hero.png"
              alt="Description of the image"
              width={500}
              height={500}
            />
            <Image
              className="absolute top-[10px] right-[350px] "
              src="/image/hot.png"
              alt="Description of the image"
              width={250}
              height={250}
            />
            <div className="absolute top-[400px]  flex gap-3">
              <div className="bg-white p-2 rounded-xl shadow-xl flex flex-row items-center gap-5">
                <Image
                  src="/image/onf.png"
                  alt="Description of the image"
                  width={90}
                  height={90}
                />
                <div>
                  <h1 className="text-black font-medium">Spicy noodles</h1>
                  <div>
                    <BasicRating />
                    <p className="text-black font-bold">
                      <span className="text-red-600">$</span> 18.00
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-2  rounded-xl shadow-xl  flex flex-row items-center gap-5">
                <Image
                  src="/image/ont.png"
                  alt="Description of the image"
                  width={90}
                  height={90}
                />
                <div>
                  <h1 className="text-black font-medium">Vegetarian salad</h1>
                  <div>
                    <BasicRating />
                    <p className="text-black font-bold">
                      <span className="text-red-600">$</span> 23.00
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto p-4 sm:p-6 lg:p-8 mt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {menuData.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center"
              >
                <div className="bg-green-200 rounded-full w-40 h-40 flex items-center justify-center mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={90}
                    height={90}
                    className="w-24 h-24 object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-gray-500">({item.description})</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home
