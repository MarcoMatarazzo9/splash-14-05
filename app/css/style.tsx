import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  dashboardContainer: {
    alignItems: "center",
    padding: 20,
    paddingBottom: 50,
  },

  logo: {
    width: 350,
    height: 60,
    marginBottom: 30,
    resizeMode: "contain",
  },

  img: {
    width: 300,
    height: 60,
    marginBottom: 20,
    resizeMode: "contain",
  },

  cardImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginVertical: 10,
  },

  login: {
    width: "100%",
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },

  senha: {
    width: "100%",
    fontSize: 14,
    color: "#555",
    marginTop: 5,
  },

  esquerda: {
    width: "100%",
    fontSize: 14,
    color: "#333",
    marginTop: 10,
    marginBottom: 5,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 20,
  },

  input: {
    borderColor: "#ccc",
    borderWidth: 1,
    width: "100%",
    padding: 12,
    marginBottom: 10,
    borderRadius: 5,
  },

  form: {
    width: "100%",
  },

  button: {
    backgroundColor: "#3F51B5",
    width: "100%",
    padding: 15,
    marginTop: 20,
    alignItems: "center",
    borderRadius: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  btn: {
    backgroundColor: "#3F51B5",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    width: 250,
  },

  entrar: {
    color: "#fff",
    fontWeight: "bold",
  },

  botao: {
    marginTop: 20,
  },

  link: {
    width: "100%",
    textAlign: "right",
    color: "#B673B6",
    marginTop: 10,
  },

  contBaixo: {
    width: "100%",
    marginTop: 10,
  },

  baixo: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  direita: {
    color: "#B673B6",
    fontSize: 13,
  },

  card: {
    width: "100%",
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  cardDescribe: {
    fontSize: 14,
    color: "#555",
  },

  likeButton: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#eee",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  likeText: {
    fontSize: 14,
  },
});

export default styles;