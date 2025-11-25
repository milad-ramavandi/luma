import { Link2, Star } from "lucide-react";
import type { ICommentCardProps } from "../../../types";

const CommentCard = ({
  user,
  rating,
  description,
  tags,
}: ICommentCardProps) => {
  return (
    <div className="bg-[#171717] p-8 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full">
            <img
              src={user.image}
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-right">
            <h4 className="text-white font-semibold">{user.name}</h4>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <span>{rating}</span>
          <Star className="w-4 h-4 fill-[#FFB340]" />
        </div>
      </div>
      <p className="text-[13px] font-semibold mb-5">{description}</p>
      <div className="flex items-center gap-1 mb-5">
        <p className="text-[16px] font-extrabold">تگ ها:</p>
        <div className="flex items-center gap-1.5">
          {tags.map((item, index) => (
            <div key={index} className="rounded-full px-1.5 bg-[#F0DCF5]">
              <span className="bg-linear-to-r from-[#8944AB] to-[#291433] bg-clip-text text-transparent">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
      <hr className="border border-white/75" />
      <div className="flex items-center justify-center gap-1.5 mt-3">
        <span className="text-[16px] font-semibold text-[#007AFF]">
          لینک به X
        </span>
        <Link2 className="w-6 h-6 text-[#007AFF]" />
      </div>
    </div>
  );
};

export default CommentCard;
