import { FlutterWidget } from "@/lib/types";

export const buttonWidgets: FlutterWidget[] = [
  {
    id: "elevated-button",
    name: "Elevated Button",
    category: "Buttons",
    description: "A Material Design elevated button.",
    previewUrl: "/widgets/index.html?id=elevated-button",
    code: `ElevatedButton(
  onPressed: () {
    print('Button pressed!');
  },
  style: ElevatedButton.styleFrom(
    backgroundColor: Colors.blue,
    foregroundColor: Colors.white,
    padding: EdgeInsets.symmetric(horizontal: 32, vertical: 16),
    shape: RoundedRectangleBorder(
      borderRadius: BorderRadius.circular(8),
    ),
  ),
  child: Text('Elevated Button'),
)`,
  },
  {
    id: "outlined-button",
    name: "Outlined Button",
    category: "Buttons",
    description: "A button with border only.",
    previewUrl: "/widgets/index.html?id=outlined-button",
    code: `OutlinedButton(...)`,
  },
];
