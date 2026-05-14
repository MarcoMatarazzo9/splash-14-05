import { Text, ScrollView } from "react-native";
import styles from "./css/style";
import HeaderImage from "./components/HeaderImage";
import CourseCard from "./components/CourseCard";
import ButtonArea from "./components/ButtonArea";

export default function DashBoard() {
  return (
    <ScrollView contentContainerStyle={styles.dashboardContainer}>
      <HeaderImage />

      <Text style={styles.titulo}>
        Cursos em Destaque
      </Text>

      <CourseCard
        title="Mortal Kombat"
        describe="ortal Kombat é uma franquia de jogos de luta focada em torneios brutais entre guerreiros da Terra (Earthrealm) e invasores de outros reinos, como Outworld, liderados por Shao Kahn ou Shang Tsung. O objetivo principal é proteger o Plano Terreno da dominação, equilibrando batalhas intensas, vingança pessoal e magia, frequentemente com um tom sombrio e violento"
        likes={200}
        image={require("../assets/mortal kombate.pgn")}
      />

      <CourseCard
        title="Planeta dos macacos"
        describe="Planeta dos Macacos (Planet of the Apes) é uma renomada franquia de ficção científica que retrata um mundo pós-apocalíptico onde macacos inteligentes evoluem e tornam-se a espécie dominante, escravizando humanos, que se tornaram primitivos e mudos. A saga explora o conflito entre as duas espécies e os efeitos de um vírus que dizimou a humanidade."
        likes={167}
        image={require("../assets/planeta dos macacos.npg")}
      />

      <CourseCard
        title="Pânico VI"
        describe="Pânico VI (2023) é um filme de terror slasher que leva a franquia para um novo cenário, abandonando a pequena cidade de Woodsboro pela movimentada Nova York. Dirigido por Matt Bettinelli-Olpin e Tyler Gillett, o longa segue os quatro sobreviventes do massacre anterior (do filme de 2022) tentando recomeçar suas vidas, apenas para serem caçados por um novo e mais brutal Ghostface."
        likes={115}
        image={require("../assets/panico.png")}
      />
      <ButtonArea text="Sair" href="/login" />
    </ScrollView>
  );
}