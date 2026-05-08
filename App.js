import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ActivityIndicator,
  ScrollView,
} from "react-native";

export default function App() {
  const [pokemon, setPokemon] = useState("");
  const [geracaoPokemon, setGeracaoPokemon] = useState("");
  const [pokemonBase, setPokemonBase] = useState("");
  const [dados, setDados] = useState(null);
  const [familia, setFamilia] = useState([]);
  const [ataques, setAtaques] = useState([]);
  const [pokemonsPorGeracao, setPokemonsPorGeracao] = useState([]);
  const [geracaoSelecionada, setGeracaoSelecionada] = useState("");
  const [formaPokemon, setFormaPokemon] = useState("normal");
  const [isShiny, setIsShiny] = useState(false);
  const [isPixelArt, setIsPixelArt] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [loading, setLoading] = useState(false);

  const themeColors = {
    default: {
      background: "#07111f",
      glowOne: "rgba(59, 130, 246, 0.22)",
      glowTwo: "rgba(14, 165, 233, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.08)",
      card: "rgba(9, 18, 33, 0.86)",
      border: "rgba(125, 211, 252, 0.2)",
      button: "#38bdf8",
      buttonText: "#05111f",
      title: "#f8fbff",
      subtitle: "#a9bdd8",
    },
    normal: {
      background: "#8e9199",
      glowOne: "rgba(255, 255, 255, 0.18)",
      glowTwo: "rgba(220, 223, 230, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.12)",
      card: "rgba(20, 24, 31, 0.72)",
      border: "rgba(255, 255, 255, 0.18)",
      button: "#f3f4f6",
      buttonText: "#111827",
      title: "#ffffff",
      subtitle: "#eef2f7",
    },
    fire: {
      background: "#c2410c",
      glowOne: "rgba(251, 146, 60, 0.22)",
      glowTwo: "rgba(239, 68, 68, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(25, 14, 10, 0.72)",
      border: "rgba(255, 195, 160, 0.22)",
      button: "#fdba74",
      buttonText: "#431407",
      title: "#fff7ed",
      subtitle: "#ffedd5",
    },
    water: {
      background: "#1d4ed8",
      glowOne: "rgba(96, 165, 250, 0.22)",
      glowTwo: "rgba(59, 130, 246, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(8, 18, 39, 0.75)",
      border: "rgba(191, 219, 254, 0.22)",
      button: "#bfdbfe",
      buttonText: "#0f172a",
      title: "#eff6ff",
      subtitle: "#dbeafe",
    },
    electric: {
      background: "#ca8a04",
      glowOne: "rgba(250, 204, 21, 0.22)",
      glowTwo: "rgba(251, 191, 36, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.12)",
      card: "rgba(28, 20, 5, 0.74)",
      border: "rgba(255, 238, 153, 0.22)",
      button: "#fef08a",
      buttonText: "#422006",
      title: "#fffbeb",
      subtitle: "#fef3c7",
    },
    grass: {
      background: "#15803d",
      glowOne: "rgba(74, 222, 128, 0.22)",
      glowTwo: "rgba(34, 197, 94, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(8, 26, 16, 0.74)",
      border: "rgba(187, 247, 208, 0.22)",
      button: "#bbf7d0",
      buttonText: "#052e16",
      title: "#f0fdf4",
      subtitle: "#dcfce7",
    },
    ice: {
      background: "#0f766e",
      glowOne: "rgba(103, 232, 249, 0.22)",
      glowTwo: "rgba(45, 212, 191, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(6, 25, 28, 0.74)",
      border: "rgba(207, 250, 254, 0.22)",
      button: "#cffafe",
      buttonText: "#134e4a",
      title: "#f0fdff",
      subtitle: "#ccfbf1",
    },
    fighting: {
      background: "#b91c1c",
      glowOne: "rgba(251, 146, 60, 0.22)",
      glowTwo: "rgba(239, 68, 68, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(31, 11, 11, 0.74)",
      border: "rgba(254, 202, 202, 0.22)",
      button: "#fecaca",
      buttonText: "#450a0a",
      title: "#fff1f2",
      subtitle: "#ffe4e6",
    },
    poison: {
      background: "#7e22ce",
      glowOne: "rgba(192, 132, 252, 0.22)",
      glowTwo: "rgba(168, 85, 247, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(23, 10, 33, 0.74)",
      border: "rgba(233, 213, 255, 0.22)",
      button: "#f3e8ff",
      buttonText: "#3b0764",
      title: "#faf5ff",
      subtitle: "#f3e8ff",
    },
    ground: {
      background: "#a16207",
      glowOne: "rgba(217, 119, 6, 0.22)",
      glowTwo: "rgba(245, 158, 11, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(30, 18, 7, 0.74)",
      border: "rgba(253, 230, 138, 0.22)",
      button: "#fef3c7",
      buttonText: "#451a03",
      title: "#fffbeb",
      subtitle: "#fde68a",
    },
    flying: {
      background: "#0ea5e9",
      glowOne: "rgba(56, 189, 248, 0.22)",
      glowTwo: "rgba(14, 165, 233, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(7, 21, 33, 0.74)",
      border: "rgba(191, 219, 254, 0.22)",
      button: "#e0f2fe",
      buttonText: "#082f49",
      title: "#f0f9ff",
      subtitle: "#e0f2fe",
    },
    psychic: {
      background: "#db2777",
      glowOne: "rgba(236, 72, 153, 0.22)",
      glowTwo: "rgba(244, 114, 182, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(32, 10, 22, 0.74)",
      border: "rgba(252, 231, 243, 0.22)",
      button: "#fce7f3",
      buttonText: "#500724",
      title: "#fff1f2",
      subtitle: "#fce7f3",
    },
    bug: {
      background: "#65a30d",
      glowOne: "rgba(132, 204, 22, 0.22)",
      glowTwo: "rgba(163, 230, 53, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(16, 24, 8, 0.74)",
      border: "rgba(236, 252, 203, 0.22)",
      button: "#ecfccb",
      buttonText: "#1a2e05",
      title: "#f7fee7",
      subtitle: "#ecfccb",
    },
    rock: {
      background: "#92400e",
      glowOne: "rgba(161, 98, 7, 0.22)",
      glowTwo: "rgba(217, 119, 6, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(28, 15, 6, 0.74)",
      border: "rgba(254, 249, 195, 0.22)",
      button: "#fef9c3",
      buttonText: "#422006",
      title: "#fffbeb",
      subtitle: "#fde68a",
    },
    ghost: {
      background: "#4c1d95",
      glowOne: "rgba(129, 140, 248, 0.22)",
      glowTwo: "rgba(168, 85, 247, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(15, 11, 31, 0.74)",
      border: "rgba(224, 231, 255, 0.22)",
      button: "#e0e7ff",
      buttonText: "#312e81",
      title: "#f5f3ff",
      subtitle: "#ddd6fe",
    },
    dragon: {
      background: "#4338ca",
      glowOne: "rgba(99, 102, 241, 0.22)",
      glowTwo: "rgba(129, 140, 248, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(10, 14, 35, 0.74)",
      border: "rgba(224, 231, 255, 0.22)",
      button: "#e0e7ff",
      buttonText: "#1e1b4b",
      title: "#eef2ff",
      subtitle: "#c7d2fe",
    },
    dark: {
      background: "#111827",
      glowOne: "rgba(71, 85, 105, 0.24)",
      glowTwo: "rgba(148, 163, 184, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.08)",
      card: "rgba(10, 10, 10, 0.78)",
      border: "rgba(255, 255, 255, 0.14)",
      button: "#e5e7eb",
      buttonText: "#111827",
      title: "#f9fafb",
      subtitle: "#d1d5db",
    },
    steel: {
      background: "#475569",
      glowOne: "rgba(148, 163, 184, 0.22)",
      glowTwo: "rgba(203, 213, 225, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(15, 23, 42, 0.72)",
      border: "rgba(226, 232, 240, 0.2)",
      button: "#e2e8f0",
      buttonText: "#0f172a",
      title: "#f8fafc",
      subtitle: "#e2e8f0",
    },
    fairy: {
      background: "#db2777",
      glowOne: "rgba(244, 114, 182, 0.22)",
      glowTwo: "rgba(253, 164, 175, 0.16)",
      glowThree: "rgba(255, 255, 255, 0.1)",
      card: "rgba(33, 10, 21, 0.74)",
      border: "rgba(252, 231, 243, 0.22)",
      button: "#fce7f3",
      buttonText: "#500724",
      title: "#fff1f2",
      subtitle: "#fce7f3",
    },
  };

  const currentTheme =
    dados?.types?.[0]?.type?.name && themeColors[dados.types[0].type.name]
      ? themeColors[dados.types[0].type.name]
      : themeColors.default;

  const generationMap = {
    1: "generation-i",
    2: "generation-ii",
    3: "generation-iii",
    4: "generation-iv",
    5: "generation-v",
    6: "generation-vi",
    7: "generation-vii",
    8: "generation-viii",
    9: "generation-ix",
  };

  function normalizarGeracao(valor) {
    const limpo = valor.trim().toLowerCase();

    if (generationMap[limpo]) {
      return generationMap[limpo];
    }

    if (generationMap[Number(limpo)]) {
      return generationMap[Number(limpo)];
    }

    if (/^generation-[ivx]+$/.test(limpo)) {
      return limpo;
    }

    return null;
  }

  async function carregarPokemonPorNome(nome) {
    const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase()}`);

    if (!resposta.ok) {
      throw new Error("pokemon-not-found");
    }

    return resposta.json();
  }

  async function aplicarFormaPokemon(forma) {
    if (!pokemonBase && !dados?.name) {
      Alert.alert("Atenção", "Busque um Pokémon primeiro.");
      return;
    }

    const nomeBase = pokemonBase || dados.name;

    if (forma === "normal") {
      setLoading(true);
      try {
        const pokemonData = await carregarPokemonPorNome(nomeBase);
        setDados(pokemonData);
        setFormaPokemon("normal");
      } catch (error) {
        Alert.alert("Erro", "Não foi possível carregar a forma normal desse Pokémon.");
      } finally {
        setLoading(false);
      }
      return;
    }

    setLoading(true);

    try {
      const speciesResposta = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${nomeBase}`);

      if (!speciesResposta.ok) {
        Alert.alert("Forma indisponível", "Não foi possível encontrar as formas especiais desse Pokémon.");
        return;
      }

      const species = await speciesResposta.json();
      const alvo = species.varieties.find((variedade) => {
        const nomeVariedade = variedade.pokemon.name;

        if (forma === "mega") {
          return nomeVariedade.includes("mega");
        }

        if (forma === "dynamax") {
          return nomeVariedade.includes("gmax") || nomeVariedade.includes("gigantamax");
        }

        return false;
      });

      if (!alvo) {
        Alert.alert(
          "Forma indisponível",
          forma === "mega"
            ? "Esse Pokémon não possui versão Mega na PokéAPI."
            : "Esse Pokémon não possui versão Dynamax/Gigantamax na PokéAPI."
        );
        return;
      }

      const pokemonData = await carregarPokemonPorNome(alvo.pokemon.name);
      setDados(pokemonData);
      setFormaPokemon(forma);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar essa forma do Pokémon.");
    } finally {
      setLoading(false);
    }
  }

  const appTheme = isDarkMode
    ? {
        pageBackground: currentTheme.background,
        glowOne: currentTheme.glowOne,
        glowTwo: currentTheme.glowTwo,
        glowThree: currentTheme.glowThree,
        card: currentTheme.card,
        border: currentTheme.border,
        title: currentTheme.title,
        subtitle: currentTheme.subtitle,
        button: currentTheme.button,
        buttonText: currentTheme.buttonText,
        inputBackground: "rgba(255, 255, 255, 0.06)",
        inputText: "#ffffff",
        inputPlaceholder: "#8ba3c7",
        modeButtonBackground: "rgba(255, 255, 255, 0.06)",
        modeButtonText: "#ffffff",
      }
    : {
        pageBackground: "#f8fafc",
        glowOne: "rgba(15, 23, 42, 0.08)",
        glowTwo: "rgba(56, 189, 248, 0.10)",
        glowThree: "rgba(148, 163, 184, 0.14)",
        card: "rgba(255, 255, 255, 0.94)",
        border: "rgba(148, 163, 184, 0.28)",
      title: "#020617",
      subtitle: "#334155",
        button: currentTheme.button,
        buttonText: "#0f172a",
        inputBackground: "rgba(15, 23, 42, 0.04)",
        inputText: "#0f172a",
        inputPlaceholder: "#64748b",
        modeButtonBackground: "rgba(15, 23, 42, 0.05)",
        modeButtonText: "#0f172a",
      };

  async function buscarPokemon() {

    if (pokemon.trim() === "") {
      Alert.alert("Atenção", "Por favor, insira o nome de um pokemon.");
      return;
    }

    setLoading(true);
    setDados(null);
    setFamilia([]);
    setAtaques([]);
    setPokemonsPorGeracao([]);
    setGeracaoSelecionada("");
    setPokemonBase("");
    setFormaPokemon("normal");
    setIsShiny(false);
    setIsPixelArt(false);
    
    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`);
      if (!resposta.ok) {
        Alert.alert("Pokemon não encontrado", "Confira o nome e tente novamente.");
        return;
      }

      const resultado = await resposta.json();
      const speciesResposta = await fetch(resultado.species.url);
      const species = await speciesResposta.json();

      const chainResponse = await fetch(species.evolution_chain.url);
      const chainData = await chainResponse.json();

      const nomesFamilia = [];

      function coletarFamilia(chain) {
        if (!chain) return;
        if (!nomesFamilia.includes(chain.species.name)) {
          nomesFamilia.push(chain.species.name);
        }
        chain.evolves_to.forEach(coletarFamilia);
      }

      coletarFamilia(chainData.chain);

      const familiaCompleta = await Promise.all(
        nomesFamilia.map(async (nome) => {
          const pokemonResposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
          const pokemonData = await pokemonResposta.json();

          return {
            name: pokemonData.name,
            image:
              pokemonData.sprites?.other?.["official-artwork"]?.front_default ||
              pokemonData.sprites?.front_default,
          };
        })
      );

      const ataquesNivel = resultado.moves
        .map((movimento) => {
          const levelMove = movimento.version_group_details.find(
            (detail) =>
              detail.move_learn_method.name === "level-up" &&
              detail.version_group.name === "scarlet-violet"
          );

          if (!levelMove) return null;

          return {
            name: movimento.move.name,
            level: levelMove.level_learned_at,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.level - b.level);

      setDados(resultado);
      setFamilia(familiaCompleta);
      setAtaques(ataquesNivel);
      setPokemonBase(resultado.name);
      setFormaPokemon("normal");
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao buscar o pokemon. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function buscarPorGeracao() {
    if (geracaoPokemon.trim() === "") {
      Alert.alert("Atenção", "Digite a geração, como 1, 2 ou generation-i.");
      return;
    }

    const geracaoNormalizada = normalizarGeracao(geracaoPokemon);

    if (!geracaoNormalizada) {
      Alert.alert("Geração inválida", "Use um número entre 1 e 9 ou generation-i, generation-ii, etc.");
      return;
    }

    setLoading(true);
    setDados(null);
    setFamilia([]);
    setAtaques([]);
    setPokemonsPorGeracao([]);
    setGeracaoSelecionada("");
    setPokemonBase("");
    setFormaPokemon("normal");

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/generation/${geracaoNormalizada}`);

      if (!resposta.ok) {
        Alert.alert("Geração não encontrada", "Confira a geração e tente novamente.");
        return;
      }

      const geracaoData = await resposta.json();
      const listaGeracao = [...geracaoData.pokemon_species]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((item) => item.name);

      setGeracaoSelecionada(geracaoData.name);
      setPokemonsPorGeracao(listaGeracao);
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao buscar a geração do pokemon.");
    } finally {
      setLoading(false);
    }
  }

  const imagemPokemon = isPixelArt
    ? isShiny
      ? dados?.sprites?.front_shiny || dados?.sprites?.other?.["official-artwork"]?.front_shiny
      : dados?.sprites?.front_default || dados?.sprites?.other?.["official-artwork"]?.front_default
    : isShiny
      ? dados?.sprites?.other?.["official-artwork"]?.front_shiny || dados?.sprites?.front_shiny
      : dados?.sprites?.other?.["official-artwork"]?.front_default || dados?.sprites?.front_default;

  const statsClassificados = dados?.stats
    ? [...dados.stats]
        .map((statInfo) => ({
          name: statInfo.stat.name,
          value: statInfo.base_stat,
        }))
        .sort((a, b) => b.value - a.value)
    : [];

  const typeColors = {
    normal: { backgroundColor: "rgba(148, 163, 184, 0.18)", borderColor: "rgba(148, 163, 184, 0.42)" },
    fire: { backgroundColor: "rgba(248, 113, 113, 0.18)", borderColor: "rgba(248, 113, 113, 0.42)" },
    water: { backgroundColor: "rgba(96, 165, 250, 0.18)", borderColor: "rgba(96, 165, 250, 0.42)" },
    electric: { backgroundColor: "rgba(250, 204, 21, 0.18)", borderColor: "rgba(250, 204, 21, 0.42)" },
    grass: { backgroundColor: "rgba(74, 222, 128, 0.18)", borderColor: "rgba(74, 222, 128, 0.42)" },
    ice: { backgroundColor: "rgba(103, 232, 249, 0.18)", borderColor: "rgba(103, 232, 249, 0.42)" },
    fighting: { backgroundColor: "rgba(251, 146, 60, 0.18)", borderColor: "rgba(251, 146, 60, 0.42)" },
    poison: { backgroundColor: "rgba(192, 132, 252, 0.18)", borderColor: "rgba(192, 132, 252, 0.42)" },
    ground: { backgroundColor: "rgba(217, 119, 6, 0.18)", borderColor: "rgba(217, 119, 6, 0.42)" },
    flying: { backgroundColor: "rgba(56, 189, 248, 0.18)", borderColor: "rgba(56, 189, 248, 0.42)" },
    psychic: { backgroundColor: "rgba(236, 72, 153, 0.18)", borderColor: "rgba(236, 72, 153, 0.42)" },
    bug: { backgroundColor: "rgba(132, 204, 22, 0.18)", borderColor: "rgba(132, 204, 22, 0.42)" },
    rock: { backgroundColor: "rgba(161, 98, 7, 0.18)", borderColor: "rgba(161, 98, 7, 0.42)" },
    ghost: { backgroundColor: "rgba(129, 140, 248, 0.18)", borderColor: "rgba(129, 140, 248, 0.42)" },
    dragon: { backgroundColor: "rgba(99, 102, 241, 0.18)", borderColor: "rgba(99, 102, 241, 0.42)" },
    dark: { backgroundColor: "rgba(71, 85, 105, 0.28)", borderColor: "rgba(148, 163, 184, 0.32)" },
    steel: { backgroundColor: "rgba(148, 163, 184, 0.18)", borderColor: "rgba(148, 163, 184, 0.42)" },
    fairy: { backgroundColor: "rgba(244, 114, 182, 0.18)", borderColor: "rgba(244, 114, 182, 0.42)" },
  };

  return (
    <View style={[styles.container, { backgroundColor: appTheme.pageBackground }]}> 
      <View style={[styles.glowOne, { backgroundColor: appTheme.glowOne }]} />
      <View style={[styles.glowTwo, { backgroundColor: appTheme.glowTwo }]} />
      <View style={[styles.glowThree, { backgroundColor: appTheme.glowThree }]} />
      <View style={styles.pokeballTopLeft}>
        <View style={styles.pokeballTopHalf} />
        <View style={[styles.pokeballBand, { backgroundColor: appTheme.border }]} />
        <View style={[styles.pokeballCenter, { backgroundColor: appTheme.pageBackground, borderColor: appTheme.border }]} />
      </View>
      <View style={styles.pokeballTopRight}>
        <View style={styles.pokeballTopHalf} />
        <View style={[styles.pokeballBand, { backgroundColor: appTheme.border }]} />
        <View style={[styles.pokeballCenter, { backgroundColor: appTheme.pageBackground, borderColor: appTheme.border }]} />
      </View>
      <View style={styles.pokeballBottomLeft}>
        <View style={styles.pokeballTopHalf} />
        <View style={[styles.pokeballBand, { backgroundColor: appTheme.border }]} />
        <View style={[styles.pokeballCenter, { backgroundColor: appTheme.pageBackground, borderColor: appTheme.border }]} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.kicker, { color: appTheme.subtitle }]}>Poke Finder</Text>
          <Text style={[styles.title, { color: appTheme.title }]}>Pokédex</Text>
          <Text style={[styles.subtitle, { color: appTheme.subtitle }]}>Pesquise pelo nome e veja a foto, tipos e atributos em uma tela mais bonita.</Text>
        </View>

        <View style={[styles.searchCard, { backgroundColor: appTheme.card, borderColor: appTheme.border }]}> 
          <TextInput
            style={[styles.input, { backgroundColor: appTheme.inputBackground, color: appTheme.inputText, borderColor: appTheme.border }]}
            placeholder="Digite o nome do pokemon"
            placeholderTextColor={appTheme.inputPlaceholder}
            value={pokemon}
            onChangeText={setPokemon}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
          />

          <TouchableOpacity
            style={[styles.button, { backgroundColor: appTheme.button }]}
            onPress={buscarPokemon}
            activeOpacity={0.85}
          >
            <Text style={[styles.buttonText, { color: appTheme.buttonText }]}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#7dd3fc" />
            <Text style={[styles.loadingText, { color: appTheme.subtitle }]}>Buscando no Pokédex...</Text>
          </View>
        )}

        {dados && (
          <View style={[styles.resultado, { backgroundColor: appTheme.card, borderColor: appTheme.border }]}> 
            <View style={styles.modePanel}>
              <TouchableOpacity
                style={[
                  styles.modeButton,
                  { backgroundColor: appTheme.modeButtonBackground, borderColor: appTheme.border },
                ]}
                onPress={() => setIsDarkMode((value) => !value)}
                activeOpacity={0.85}
              >
                <Text style={[styles.modeButtonText, { color: appTheme.modeButtonText }]}> 
                  {isDarkMode ? "Claro" : "Escuro"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modeButton,
                  { backgroundColor: appTheme.modeButtonBackground, borderColor: appTheme.border },
                ]}
                onPress={() => setIsPixelArt((value) => !value)}
                activeOpacity={0.85}
              >
                <Text style={[styles.modeButtonText, { color: appTheme.modeButtonText }]}> 
                  {isPixelArt ? "Pixel art" : "Artwork"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modeButton,
                  { backgroundColor: appTheme.modeButtonBackground, borderColor: appTheme.border },
                ]}
                onPress={() => setIsShiny((value) => !value)}
                activeOpacity={0.85}
              >
                <Text style={[styles.modeButtonText, { color: appTheme.modeButtonText }]}> 
                  {isShiny ? "Shiny" : "Normal"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modeButton,
                  { backgroundColor: appTheme.modeButtonBackground, borderColor: appTheme.border },
                ]}
                onPress={() => aplicarFormaPokemon("mega")}
                activeOpacity={0.85}
              >
                <Text style={[styles.modeButtonText, { color: appTheme.modeButtonText }]}>Mega</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.modeButton,
                  { backgroundColor: appTheme.modeButtonBackground, borderColor: appTheme.border },
                ]}
                onPress={() => aplicarFormaPokemon("dynamax")}
                activeOpacity={0.85}
              >
                <Text style={[styles.modeButtonText, { color: appTheme.modeButtonText }]}>Dynamax</Text>
              </TouchableOpacity>
            </View>

            {imagemPokemon ? (
              <View style={styles.imageWrap}>
                <Image source={{ uri: imagemPokemon }} style={styles.pokemonImage} resizeMode="contain" />
              </View>
            ) : null}

            <View style={styles.nameRow}>
              <Text style={[styles.pokemonName, { color: appTheme.title }]}>{dados.name}</Text>
              <Text style={[styles.badge, { color: appTheme.buttonText, backgroundColor: appTheme.button }]}>#{String(dados.id).padStart(3, "0")}</Text>
            </View>

            <View style={styles.typeRow}>
              {dados.types.map((typeInfo) => (
                <View
                  key={typeInfo.slot}
                  style={[
                    styles.typeChip,
                    typeColors[typeInfo.type.name] || styles.defaultTypeChip,
                  ]}
                >
                  <Text style={[styles.typeText, { color: appTheme.title }]}>{typeInfo.type.name}</Text>
                </View>
              ))}
            </View>

            <View style={styles.statsGrid}>
              <View style={[styles.statBox, { backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.04)" }]}>
                <Text style={[styles.statLabel, { color: appTheme.subtitle }]}>Altura</Text>
                <Text style={[styles.statValue, { color: appTheme.title }]}>{dados.height}</Text>
              </View>
              <View style={[styles.statBox, { backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.04)" }]}>
                <Text style={[styles.statLabel, { color: appTheme.subtitle }]}>Peso</Text>
                <Text style={[styles.statValue, { color: appTheme.title }]}>{dados.weight}</Text>
              </View>
            </View>

            {statsClassificados.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={[styles.sectionTitle, { color: appTheme.title }]}>Gráfico de stats</Text>
                <View style={[styles.chartWrap, { backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.04)" }]}>
                  {statsClassificados.map((stat, index) => (
                    <View key={stat.name} style={styles.chartItem}>
                      <View style={styles.chartColumn}>
                        <View
                          style={[
                            styles.chartBar,
                            {
                              height: `${Math.min((stat.value / 180) * 100, 100)}%`,
                              backgroundColor: appTheme.button,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[styles.chartValue, { color: appTheme.title }]}>{stat.value}</Text>
                      <Text style={[styles.chartLabel, { color: appTheme.subtitle }]}>{stat.name.replace("special-attack", "sp. atk").replace("special-defense", "sp. def")}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {familia.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={[styles.sectionTitle, { color: appTheme.title }]}>Família</Text>
                <View style={styles.familyRow}>
                  {familia.map((item) => (
                    <View key={item.name} style={styles.familyCard}>
                      <View style={[styles.familyImageWrap, { backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.08)" : "rgba(15, 23, 42, 0.06)" }]}>
                        {item.image ? (
                          <Image source={{ uri: item.image }} style={styles.familyImage} resizeMode="contain" />
                        ) : (
                          <Text style={[styles.familyFallback, { color: appTheme.title }]}>?</Text>
                        )}
                      </View>
                      <Text style={[styles.familyName, { color: appTheme.subtitle }]}>{item.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {ataques.length > 0 && (
              <View style={styles.sectionBlock}>
                <Text style={[styles.sectionTitle, { color: appTheme.title }]}>Ataques por nível</Text>
                <View style={styles.moveList}>
                  {ataques.slice(0, 12).map((move) => (
                    <View key={`${move.name}-${move.level}`} style={[styles.moveItem, { backgroundColor: isDarkMode ? "rgba(255, 255, 255, 0.06)" : "rgba(15, 23, 42, 0.04)" }]}>
                      <Text style={[styles.moveLevel, { color: appTheme.button }]}>Nv. {move.level}</Text>
                      <Text style={[styles.moveName, { color: appTheme.title }]}>{move.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 72,
    paddingBottom: 40,
  },
  glowOne: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(59, 130, 246, 0.22)",
    top: -40,
    right: -70,
  },
  glowTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(14, 165, 233, 0.16)",
    top: 180,
    left: -70,
  },
  glowThree: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    bottom: 80,
    right: 24,
  },
  pokeballTopLeft: {
    position: "absolute",
    width: 110,
    height: 110,
    borderRadius: 55,
    overflow: "hidden",
    top: 42,
    left: -20,
    opacity: 0.18,
    transform: [{ rotate: "-18deg" }],
  },
  pokeballTopRight: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    overflow: "hidden",
    top: 210,
    right: -32,
    opacity: 0.14,
    transform: [{ rotate: "12deg" }],
  },
  pokeballBottomLeft: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    overflow: "hidden",
    bottom: 70,
    left: -48,
    opacity: 0.12,
    transform: [{ rotate: "8deg" }],
  },
  pokeballTopHalf: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "#ef4444",
  },
  pokeballBand: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    height: 14,
    marginTop: -7,
  },
  pokeballCenter: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 28,
    height: 28,
    marginLeft: -14,
    marginTop: -14,
    borderRadius: 14,
    borderWidth: 6,
  },
  header: {
    marginBottom: 20,
  },
  kicker: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    color: "#f8fbff",
    marginBottom: 10,
  },
  subtitle: {
    color: "#a9bdd8",
    fontSize: 15,
    lineHeight: 22,
  },
  searchCard: {
    borderWidth: 1,
    borderRadius: 24,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.28,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  input: {
    width: "100%",
    height: 54,
    borderColor: "rgba(125, 211, 252, 0.2)",
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 14,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    color: "#fff",
    fontSize: 16,
  },
  button: {
    width: "100%",
    height: 54,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.28,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "800",
  },
  resultado: {
    marginTop: 20,
    padding: 20,
    borderRadius: 28,
    width: "100%",
    borderWidth: 1,
  },
  modePanel: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
  },
  modeButton: {
    flexGrow: 1,
    minWidth: 88,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  modeButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "800",
  },
  imageWrap: {
    width: "100%",
    height: 220,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  pokemonImage: {
    width: 200,
    height: 200,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  pokemonName: {
    fontSize: 26,
    fontWeight: "800",
    color: "#f8fbff",
    textTransform: "capitalize",
  },
  badge: {
    color: "#7dd3fc",
    fontSize: 14,
    fontWeight: "800",
    backgroundColor: "rgba(125, 211, 252, 0.12)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    overflow: "hidden",
  },
  typeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 18,
  },
  typeChip: {
    backgroundColor: "rgba(56, 189, 248, 0.14)",
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.3)",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  typeText: {
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 18,
    padding: 14,
  },
  statLabel: {
    color: "#8ba3c7",
    fontSize: 13,
    marginBottom: 6,
  },
  statValue: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "800",
  },
  sectionBlock: {
    marginTop: 20,
  },
  sectionTitle: {
    color: "#f8fbff",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
  },
  familyRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  familyCard: {
    width: 96,
    alignItems: "center",
  },
  familyImageWrap: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    overflow: "hidden",
  },
  familyImage: {
    width: 74,
    height: 74,
  },
  familyFallback: {
    fontWeight: "800",
    fontSize: 18,
  },
  familyName: {
    color: "#e2e8f0",
    fontSize: 12,
    textTransform: "capitalize",
    textAlign: "center",
  },
  moveList: {
    gap: 10,
  },
  moveItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
  },
  moveLevel: {
    color: "#7dd3fc",
    fontWeight: "800",
    marginRight: 10,
  },
  moveName: {
    color: "#ffffff",
    fontWeight: "700",
    textTransform: "capitalize",
    flex: 1,
    textAlign: "right",
  },
  chartWrap: {
    height: 240,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: 10,
    paddingTop: 12,
    paddingBottom: 6,
    paddingHorizontal: 4,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  chartItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    height: "100%",
  },
  chartColumn: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 8,
  },
  chartBar: {
    width: "100%",
    minHeight: 18,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  chartValue: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 12,
    marginBottom: 6,
  },
  chartLabel: {
    color: "#dbeafe",
    fontSize: 10,
    textAlign: "center",
    textTransform: "capitalize",
    minHeight: 28,
    lineHeight: 13,
  },
  loadingWrap: {
    marginTop: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
});