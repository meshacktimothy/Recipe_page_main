import {
    Container, HeaderText, FoodImg, HeaderParagraph, BrekeLine, PreparationTimeDiv, PreparationHeader, ListItem, Span, IngredientsText, InstructionsText, IngredientsNumber, Num, NutritionHearder,
    NutritionParagraph, CaloriseDiv, Fat, Protein, Carbs, CaloriesText
} from "./styles"
import OmeletteFood from "./../../assets/images/image-omelette.jpeg"
import { Line } from "../../components/Line/style"
export default function index() {
    return (
        <Container>
            <FoodImg src={OmeletteFood} />
            <HeaderText>Simple Omelette Recipe</HeaderText>
            <HeaderParagraph>An easy and quick dish, perfect for any meal. This classic omelette combines beaten eggs <BrekeLine /> cooked to perfection, optionally filled with your choice of cheese, vegetables, or meats.</HeaderParagraph>
            <PreparationTimeDiv>
                <PreparationHeader>Preparation time</PreparationHeader>
                <ListItem><Span>Total: </Span>Approximately 10 minutes</ListItem>
                <ListItem><Span>Preparation: </Span> 5 minutes</ListItem>
                <ListItem><Span>Cooking: </Span>5 minutes</ListItem>
            </PreparationTimeDiv>
            <IngredientsText>Ingredients</IngredientsText>
            <ListItem>2-3 large eggs</ListItem>
            <ListItem>Salt, to taste</ListItem>
            <ListItem>Pepper, to taste</ListItem>
            <ListItem>1 tablespoon of butter or oil</ListItem>
            <ListItem>Optional fillings: cheese, diced vegetables, cooked meats, herbs</ListItem>
            <Line />
            <InstructionsText>Instructions</InstructionsText>
            <IngredientsNumber><Num>1.</Num><Span> Beat the eggs:</Span> In a bowl, beat the eggs with a pinch of salt and pepper until they are <BrekeLine /> well mixed. You can add a tablespoon of water or milk for a fluffier texture.</IngredientsNumber>
            <IngredientsNumber><Num>2.</Num><Span> Heat the pan:</Span> Place a non-stick frying pan over medium heat and add butter or oil.</IngredientsNumber>
            <IngredientsNumber><Num>3.</Num><Span> Cook the omelette:</Span>Once the butter is melted and bubbling, pour in the eggs. Tilt the <BrekeLine />
                pan to ensure the eggs evenly coat the surface.</IngredientsNumber>
            <IngredientsNumber><Num>4.</Num><Span> Add fillings (optional):</Span> When the eggs begin to set at the edges but are still slightly <BrekeLine />
                runny in the middle, sprinkle your chosen fillings over one half of the omelette.</IngredientsNumber>
            <IngredientsNumber><Num>5.</Num><Span> Fold and serve:</Span>As the omelette continues to cook, carefully lift one edge and fold it <BrekeLine />
                over the fillings. Let it cook for another minute, then slide it onto a plate.</IngredientsNumber>
            <IngredientsNumber><Num>6.</Num><Span> Enjoy:</Span> Serve hot, with additional salt and pepper if needed.</IngredientsNumber>
            <Line />
            {/* --------Nutrition----- */}

            <NutritionHearder>Nutrition</NutritionHearder>
            <NutritionParagraph>The table below shows nutritional values per serving without the additional fillings.</NutritionParagraph>
            <CaloriseDiv>
                Calories   <CaloriesText>277kcal</CaloriesText>
            </CaloriseDiv>
            <Line />
            <CaloriseDiv>
                Carbs<Carbs>0g</Carbs>
            </CaloriseDiv>
            <Line /><CaloriseDiv>Protein
                <Protein>20g</Protein>
            </CaloriseDiv>
            <Line /><CaloriseDiv>Fat
                <Fat>22g</Fat>
            </CaloriseDiv>

        </Container>
    )
}
