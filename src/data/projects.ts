export interface Project {
	name: string;
	tech: string;
	text: string;
	points?: string[];
	link?: string;
}

export const projects: Project[] = [
	{
		name: "Custom game engine",
		tech: "C#, MonoGame, HLSL, Vulkan",
		text: "A 2D game engine with a fully shader-driven rendering pipeline, in development since April 2024.",
		points: [
			"Real-time mesh generation and multithreaded simulation systems",
			"HLSL shaders, with the renderer moved from DirectX to OpenGL and then Vulkan",
			"A UI library that turns HTML and CSS into live C# interface elements",
		],
	},
	{
		name: "Neural network from scratch",
		tech: "C++",
		text: "A small neural network framework written to understand how backpropagation works.",
		link: "https://github.com/AlexBoyle/Neural-Network",
	},
	{
		name: "Ludum Dare 35",
		tech: "C#, Unity",
		text: "A game about an alien escaping from Area 51, made in about 40 hours for a game jam.",
		link: "https://github.com/AlexBoyle/LudumDare35",
	},
	{
		name: "Advent of Code",
		tech: "JavaScript",
		text: "Solutions to the yearly programming puzzles.",
		link: "https://github.com/AlexBoyle/AdventOfCode",
	},
];
