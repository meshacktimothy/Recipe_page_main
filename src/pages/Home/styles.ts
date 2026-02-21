import styled from "@emotion/styled";
import { colors } from "../../styles/color";

export const Container = styled.div`
background:${colors.white};
height:70%;
border-radius:10px;
padding:30px;
margin:40px 0px 40px 0px;
`;
export const HeaderText = styled.h1`
font-size:40px;
align-items: start;
  font-weight: 800;

    `;
export const FoodImg = styled.img`
width:600px;
height:230px;
border-radius:10px;
color:${colors.secondary02};
`;
export const HeaderParagraph = styled.p`
font-size:16px;
  font-weight: 400;
  color:${colors.primary03};
  `;
export const BrekeLine = styled.br``;
export const PreparationTimeDiv = styled.div`
  background:${colors.secondary03};
  border-radius:10px;
  padding:10px;
  `;
export const PreparationHeader = styled.h2`
  color:${colors.primary02};
  font-size:20px;
  margin:0;
  `;
export const ListItem = styled.li`
  color:${colors.primary03};
font-size:16px;
  font-weight: 400;
  margin-left:20px;
  margin-top:10px;
  `;
export const Span = styled.span`
   font-weight: bold;

`;
export const IngredientsText = styled.h2`
  color:${colors.secondary01};
font-size:28px;
font-weight:700;
`;
export const InstructionsText = styled.h2`
  color:${colors.secondary01};
font-size:28px;
font-weight:800;`;
export const IngredientsNumber = styled.p`
  color:${colors.primary03};
font-size:16px;
  font-weight: 400;
  margin-top:10px;
  
  `;

export const Num = styled.span`
  color:${colors.secondary01};
  font-weight: 700;

`;
export const NutritionHearder = styled.h2`
  color:${colors.secondary01};
font-size:28px;
font-weight:700;
`;
export const NutritionParagraph = styled.p`  color:${colors.primary03};
 font-size:16px;
  font-weight: 400;
  margin-top:10px;
  `;
export const CaloriseDiv = styled.p`
color:${colors.primary03};
margin-left:30px;
// font-size:16px;
// font-weight: 400;
margin-top:30px;
`;
export const CaloriesText = styled.span`
margin-left:40%;
color:${colors.primary02};
font-size:18px;
font-weight:700;
`;
// export const CaloriesNumber = styled.h2`
// // margin-left:-45px;
// `;
export const Protein = styled.span`
margin-left:41.5%;
color:${colors.primary02};
font-size:18px;
font-weight:700;
`;
export const Carbs = styled.span`
margin-left:43.5%;
color:${colors.primary02};
font-size:18px;
font-weight:700;
`;

export const Fat = styled.span`
margin-left:45.5%;
color:${colors.primary02};
font-size:18px;
font-weight:700;
`;
// export const CaloriesNumber = styled.p``;
