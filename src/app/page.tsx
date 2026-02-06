"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Dumbbell, 
  Apple, 
  Target, 
  Calendar, 
  Trophy, 
  Flame,
  CheckCircle2,
  Clock,
  TrendingUp,
  Heart,
  User,
  Weight,
  Cake
} from "lucide-react";

type Goal = "perder-peso" | "ganhar-massa";
type Step = "onboarding" | "goal-selection" | "challenge";

interface UserData {
  name: string;
  age: string;
  weight: string;
}

interface Exercise {
  name: string;
  reps: string;
  sets: number;
  rest: string;
}

interface Meal {
  time: string;
  name: string;
  description: string;
  calories: number;
}

export default function Home() {
  const [step, setStep] = useState<Step>("onboarding");
  const [userData, setUserData] = useState<UserData>({ name: "", age: "", weight: "" });
  const [currentDay, setCurrentDay] = useState(1);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [completedMeals, setCompletedMeals] = useState<Set<string>>(new Set());

  const exercisesPerdaPeso: Exercise[] = [
    { name: "Polichinelos", reps: "30 segundos", sets: 3, rest: "30s" },
    { name: "Burpees", reps: "10 repetições", sets: 3, rest: "45s" },
    { name: "Mountain Climbers", reps: "20 repetições", sets: 3, rest: "30s" },
    { name: "Agachamento", reps: "15 repetições", sets: 4, rest: "30s" },
    { name: "Prancha", reps: "30 segundos", sets: 3, rest: "30s" },
    { name: "Corrida Estacionária", reps: "1 minuto", sets: 3, rest: "30s" },
  ];

  const exercisesGanhoMassa: Exercise[] = [
    { name: "Flexões", reps: "12-15 repetições", sets: 4, rest: "60s" },
    { name: "Agachamento Profundo", reps: "15 repetições", sets: 4, rest: "60s" },
    { name: "Afundo", reps: "12 cada perna", sets: 3, rest: "45s" },
    { name: "Prancha Lateral", reps: "30s cada lado", sets: 3, rest: "30s" },
    { name: "Tríceps no Banco", reps: "12 repetições", sets: 4, rest: "45s" },
    { name: "Elevação de Panturrilha", reps: "20 repetições", sets: 4, rest: "30s" },
  ];

  const dietaPerdaPeso: Meal[] = [
    { time: "07:00", name: "Café da Manhã", description: "2 ovos mexidos + 1 fatia de pão integral + café sem açúcar", calories: 320 },
    { time: "10:00", name: "Lanche", description: "1 maçã + 10 amêndoas", calories: 150 },
    { time: "12:30", name: "Almoço", description: "Peito de frango grelhado (150g) + salada verde + 3 col. arroz integral", calories: 450 },
    { time: "15:30", name: "Lanche", description: "Iogurte natural + 1 col. aveia", calories: 180 },
    { time: "19:00", name: "Jantar", description: "Peixe grelhado (150g) + legumes no vapor + salada", calories: 380 },
  ];

  const dietaGanhoMassa: Meal[] = [
    { time: "07:00", name: "Café da Manhã", description: "3 ovos + 2 fatias pão integral + pasta amendoim + banana", calories: 550 },
    { time: "10:00", name: "Lanche", description: "Vitamina: leite + whey + aveia + banana", calories: 380 },
    { time: "12:30", name: "Almoço", description: "Frango (200g) + arroz (5 col.) + feijão + batata doce + salada", calories: 720 },
    { time: "15:30", name: "Lanche", description: "Sanduíche natural: frango + queijo + abacate", calories: 420 },
    { time: "18:00", name: "Pré-treino", description: "Banana + pasta amendoim", calories: 250 },
    { time: "20:00", name: "Jantar", description: "Carne vermelha magra (200g) + arroz + legumes + salada", calories: 650 },
  ];

  const exercises = goal === "perder-peso" ? exercisesPerdaPeso : exercisesGanhoMassa;
  const meals = goal === "perder-peso" ? dietaPerdaPeso : dietaGanhoMassa;
  const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);

  const toggleExercise = (exerciseName: string) => {
    const newCompleted = new Set(completedExercises);
    if (newCompleted.has(exerciseName)) {
      newCompleted.delete(exerciseName);
    } else {
      newCompleted.add(exerciseName);
    }
    setCompletedExercises(newCompleted);
  };

  const toggleMeal = (mealName: string) => {
    const newCompleted = new Set(completedMeals);
    if (newCompleted.has(mealName)) {
      newCompleted.delete(mealName);
    } else {
      newCompleted.add(mealName);
    }
    setCompletedMeals(newCompleted);
  };

  const exerciseProgress = (completedExercises.size / exercises.length) * 100;
  const mealProgress = (completedMeals.size / meals.length) * 100;
  const dayProgress = ((currentDay - 1) / 30) * 100;

  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userData.name && userData.age && userData.weight) {
      setStep("goal-selection");
    }
  };

  const handleGoalSelection = (selectedGoal: Goal) => {
    setGoal(selectedGoal);
    setStep("challenge");
  };

  // ONBOARDING SCREEN
  if (step === "onboarding") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-pink-600 flex items-center justify-center mb-4">
              <Target className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Desafio 30 Dias
            </CardTitle>
            <CardDescription className="text-base mt-2">
              Vamos começar sua transformação! Preencha seus dados abaixo.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleOnboardingSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2 text-base">
                  <User className="w-4 h-4 text-orange-500" />
                  Nome
                </Label>
                <Input
                  id="name"
                  placeholder="Digite seu nome"
                  value={userData.name}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  required
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="age" className="flex items-center gap-2 text-base">
                  <Cake className="w-4 h-4 text-blue-500" />
                  Idade
                </Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Digite sua idade"
                  value={userData.age}
                  onChange={(e) => setUserData({ ...userData, age: e.target.value })}
                  required
                  min="1"
                  max="120"
                  className="h-12 text-base"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="weight" className="flex items-center gap-2 text-base">
                  <Weight className="w-4 h-4 text-green-500" />
                  Peso (kg)
                </Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="Digite seu peso em kg"
                  value={userData.weight}
                  onChange={(e) => setUserData({ ...userData, weight: e.target.value })}
                  required
                  min="1"
                  step="0.1"
                  className="h-12 text-base"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 text-base bg-gradient-to-r from-orange-400 to-pink-600 hover:from-orange-500 hover:to-pink-700 transition-all duration-300"
              >
                Continuar
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // GOAL SELECTION SCREEN
  if (step === "goal-selection") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2">
                Olá, <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">{userData.name}</span>!
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                {userData.age} anos • {userData.weight}kg
              </p>
              <p className="text-xl text-gray-700 dark:text-gray-300 mt-4">
                Escolha seu objetivo para começar o desafio
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-orange-400"
                onClick={() => handleGoalSelection("perder-peso")}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center mb-4">
                    <Flame className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Perder Peso</CardTitle>
                  <CardDescription className="text-base">
                    Queime calorias e defina seu corpo
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500" />
                    <span>Exercícios cardio intensos</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500" />
                    <span>Dieta com déficit calórico</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500" />
                    <span>~1.480 calorias/dia</span>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600">
                    Começar Agora
                  </Button>
                </CardContent>
              </Card>

              <Card 
                className="cursor-pointer hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 hover:border-blue-400"
                onClick={() => handleGoalSelection("ganhar-massa")}
              >
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-4">
                    <Dumbbell className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Ganhar Massa</CardTitle>
                  <CardDescription className="text-base">
                    Construa músculos e força
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>Exercícios de força</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>Dieta com superávit calórico</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                    <span>~2.970 calorias/dia</span>
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700">
                    Começar Agora
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <Calendar className="w-8 h-8 mx-auto mb-2 text-orange-500" />
                <p className="font-bold text-2xl">30</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Dias</p>
              </div>
              <div className="text-center p-4">
                <Dumbbell className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <p className="font-bold text-2xl">6</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Exercícios/dia</p>
              </div>
              <div className="text-center p-4">
                <Apple className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="font-bold text-2xl">5-6</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Refeições/dia</p>
              </div>
              <div className="text-center p-4">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                <p className="font-bold text-2xl">100%</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Em casa</p>
              </div>
            </div>

            <div className="text-center mt-8">
              <Button 
                variant="outline" 
                onClick={() => setStep("onboarding")}
              >
                Voltar
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // CHALLENGE SCREEN
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                  {userData.name} - Desafio 30 Dias
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                {goal === "perder-peso" ? "Perda de Peso" : "Ganho de Massa Muscular"} • {userData.age} anos • {userData.weight}kg
              </p>
            </div>
            <Button 
              variant="outline" 
              onClick={() => {
                setStep("goal-selection");
                setCompletedExercises(new Set());
                setCompletedMeals(new Set());
                setCurrentDay(1);
              }}
            >
              Trocar Objetivo
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-orange-500" />
                    <span className="font-semibold">Dia {currentDay}/30</span>
                  </div>
                  <Badge variant="secondary">{Math.round(dayProgress)}%</Badge>
                </div>
                <Progress value={dayProgress} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Dumbbell className="w-5 h-5 text-blue-500" />
                    <span className="font-semibold">Exercícios</span>
                  </div>
                  <Badge variant="secondary">{completedExercises.size}/{exercises.length}</Badge>
                </div>
                <Progress value={exerciseProgress} className="h-2" />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Apple className="w-5 h-5 text-green-500" />
                    <span className="font-semibold">Refeições</span>
                  </div>
                  <Badge variant="secondary">{completedMeals.size}/{meals.length}</Badge>
                </div>
                <Progress value={mealProgress} className="h-2" />
              </CardContent>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="exercicios" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="exercicios" className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4" />
              Exercícios
            </TabsTrigger>
            <TabsTrigger value="dieta" className="flex items-center gap-2">
              <Apple className="w-4 h-4" />
              Dieta
            </TabsTrigger>
          </TabsList>

          <TabsContent value="exercicios" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="w-5 h-5" />
                  Treino do Dia {currentDay}
                </CardTitle>
                <CardDescription>
                  Complete todos os exercícios para maximizar seus resultados
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {exercises.map((exercise, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      completedExercises.has(exercise.name)
                        ? "bg-green-50 dark:bg-green-900/20 border-green-500"
                        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={completedExercises.has(exercise.name)}
                        onCheckedChange={() => toggleExercise(exercise.name)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{exercise.name}</h3>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-orange-500" />
                            <span className="text-gray-600 dark:text-gray-400">{exercise.reps}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-blue-500" />
                            <span className="text-gray-600 dark:text-gray-400">{exercise.sets} séries</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-green-500" />
                            <span className="text-gray-600 dark:text-gray-400">Descanso: {exercise.rest}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentDay(Math.max(1, currentDay - 1))}
                      disabled={currentDay === 1}
                    >
                      Dia Anterior
                    </Button>
                    <Button
                      onClick={() => {
                        if (currentDay < 30) {
                          setCurrentDay(currentDay + 1);
                          setCompletedExercises(new Set());
                          setCompletedMeals(new Set());
                        }
                      }}
                      disabled={currentDay === 30}
                      className="bg-gradient-to-r from-orange-400 to-pink-600 hover:from-orange-500 hover:to-pink-700"
                    >
                      {currentDay === 30 ? "Desafio Completo!" : "Próximo Dia"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Heart className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Dicas Importantes</h3>
                    <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                      <li>• Faça aquecimento de 5 minutos antes de começar</li>
                      <li>• Mantenha a postura correta durante os exercícios</li>
                      <li>• Beba água durante o treino</li>
                      <li>• Alongue-se ao final do treino</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="dieta" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Apple className="w-5 h-5" />
                      Plano Alimentar
                    </CardTitle>
                    <CardDescription>
                      Siga o plano para alcançar seus objetivos
                    </CardDescription>
                  </div>
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                    {totalCalories} kcal/dia
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {meals.map((meal, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      completedMeals.has(meal.name)
                        ? "bg-green-50 dark:bg-green-900/20 border-green-500"
                        : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={completedMeals.has(meal.name)}
                        onCheckedChange={() => toggleMeal(meal.name)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{meal.name}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {meal.time}
                            </p>
                          </div>
                          <Badge variant="secondary">{meal.calories} kcal</Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {meal.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-800">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Apple className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-2">Dicas Nutricionais</h3>
                    <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                      <li>• Beba pelo menos 2 litros de água por dia</li>
                      <li>• Evite alimentos processados e açúcar refinado</li>
                      <li>• Faça as refeições nos horários indicados</li>
                      <li>• Ajuste as porções conforme sua necessidade</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {currentDay === 30 && exerciseProgress === 100 && mealProgress === 100 && (
          <Card className="mt-6 bg-gradient-to-r from-yellow-400 to-orange-500 border-0 text-white">
            <CardContent className="pt-6 text-center">
              <Trophy className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-2">Parabéns, {userData.name}!</h2>
              <p className="text-lg">Você completou o Desafio 30 Dias!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
