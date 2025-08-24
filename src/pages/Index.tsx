import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;


// import React, { useState, useRef, useEffect } from 'react';

// const Index = () => {
//   const [selectedWidget, setSelectedWidget] = useState('default');
//   const [copiedCode, setCopiedCode] = useState(false);
//   const [showCode, setShowCode] = useState(false);
//   const [isFullscreen, setIsFullscreen] = useState(false);
//   const iframeRef = useRef(null);

//   // Your Flutter web app URL (update this after building)
//   const FLUTTER_APP_URL = 'http://localhost:8080'; // Change to your deployed URL

//   // Widget configurations
//   const widgets = [
//     {
//       id: 'button',
//       name: 'Custom Button',
//       description: 'A beautifully styled button with customizable properties',
//       config: { text: 'Click Me!', color: '#2196F3' },
//       code: `ElevatedButton(
//   onPressed: () {
//     // Your action here
//   },
//   style: ElevatedButton.styleFrom(
//     backgroundColor: Colors.blue,
//     padding: EdgeInsets.symmetric(horizontal: 32, vertical: 16),
//   ),
//   child: Text(
//     'Click Me!',
//     style: TextStyle(fontSize: 18, color: Colors.white),
//   ),
// )`
//     },
//     {
//       id: 'card',
//       name: 'Material Card',
//       description: 'An elegant card with actions',
//       config: { title: 'Featured Widget', subtitle: 'This is an amazing card component' },
//       code: `Card(
//   elevation: 8,
//   shape: RoundedRectangleBorder(
//     borderRadius: BorderRadius.circular(16),
//   ),
//   child: Padding(
//     padding: EdgeInsets.all(20),
//     child: Column(
//       mainAxisSize: MainAxisSize.min,
//       children: [
//         Icon(Icons.star, size: 48, color: Colors.amber),
//         SizedBox(height: 16),
//         Text(
//           'Featured Widget',
//           style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
//         ),
//         SizedBox(height: 8),
//         Text(
//           'This is an amazing card component',
//           style: TextStyle(fontSize: 16, color: Colors.grey[600]),
//           textAlign: TextAlign.center,
//         ),
//       ],
//     ),
//   ),
// )`
//     },
//     {
//       id: 'animated_container',
//       name: 'Animated Container',
//       description: 'A smooth animated container with color and size transitions',
//       config: {},
//       code: `TweenAnimationBuilder<double>(
//   tween: Tween(begin: 0, end: 1),
//   duration: Duration(seconds: 2),
//   builder: (context, value, child) {
//     return Container(
//       width: 200 + (value * 100),
//       height: 200 + (value * 100),
//       decoration: BoxDecoration(
//         color: Color.lerp(Colors.blue, Colors.purple, value),
//         borderRadius: BorderRadius.circular(20 + (value * 30)),
//         boxShadow: [
//           BoxShadow(
//             color: Colors.black.withOpacity(0.2),
//             blurRadius: 10 + (value * 20),
//             offset: Offset(0, 5 + (value * 10)),
//           ),
//         ],
//       ),
//       child: Center(
//         child: Text(
//           'Animated!',
//           style: TextStyle(
//             color: Colors.white,
//             fontSize: 20 + (value * 10),
//             fontWeight: FontWeight.bold,
//           ),
//         ),
//       ),
//     );
//   },
// )`
//     },
//     {
//       id: 'custom_form',
//       name: 'Contact Form',
//       description: 'A complete form with input fields and validation',
//       config: {},
//       code: `Container(
//   padding: EdgeInsets.all(24),
//   decoration: BoxDecoration(
//     color: Colors.white,
//     borderRadius: BorderRadius.circular(16),
//     boxShadow: [
//       BoxShadow(
//         color: Colors.black.withOpacity(0.1),
//         blurRadius: 20,
//         offset: Offset(0, 10),
//       ),
//     ],
//   ),
//   child: Column(
//     mainAxisSize: MainAxisSize.min,
//     children: [
//       Text(
//         'Contact Form',
//         style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
//       ),
//       SizedBox(height: 20),
//       TextField(
//         decoration: InputDecoration(
//           labelText: 'Name',
//           border: OutlineInputBorder(
//             borderRadius: BorderRadius.circular(8),
//           ),
//           prefixIcon: Icon(Icons.person),
//         ),
//       ),
//       SizedBox(height: 16),
//       TextField(
//         decoration: InputDecoration(
//           labelText: 'Email',
//           border: OutlineInputBorder(
//             borderRadius: BorderRadius.circular(8),
//           ),
//           prefixIcon: Icon(Icons.email),
//         ),
//       ),
//       SizedBox(height: 20),
//       ElevatedButton(
//         onPressed: () {},
//         style: ElevatedButton.styleFrom(
//           minimumSize: Size(double.infinity, 48),
//           shape: RoundedRectangleBorder(
//             borderRadius: BorderRadius.circular(8),
//           ),
//         ),
//         child: Text('Submit'),
//       ),
//     ],
//   ),
// )`
//     },
//     {
//       id: 'chart',
//       name: 'Simple Chart',
//       description: 'A custom painted chart widget',
//       config: {},
//       code: `CustomPaint(
//   painter: SimpleChartPainter(),
//   child: Container(
//     width: 400,
//     height: 300,
//   ),
// )

// // Custom Painter Class
// class SimpleChartPainter extends CustomPainter {
//   @override
//   void paint(Canvas canvas, Size size) {
//     final paint = Paint()
//       ..style = PaintingStyle.fill;

//     final barWidth = size.width / 5;
//     final values = [0.3, 0.7, 0.5, 0.9, 0.4];
    
//     for (int i = 0; i < values.length; i++) {
//       paint.color = Colors.primaries[i % Colors.primaries.length];
//       final barHeight = size.height * values[i];
//       canvas.drawRect(
//         Rect.fromLTWH(
//           i * barWidth + 10,
//           size.height - barHeight,
//           barWidth - 20,
//           barHeight,
//         ),
//         paint,
//       );
//     }
//   }

//   @override
//   bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
// }`
//     }
//   ];

//   const loadWidget = (widgetId, config = {}) => {
//     setSelectedWidget(widgetId);
//     setShowCode(false);
    
//     // Send message to Flutter iframe
//     if (iframeRef.current && iframeRef.current.contentWindow) {
//       const message = {
//         type: 'loadWidget',
//         widget: widgetId,
//         config: config
//       };
//       iframeRef.current.contentWindow.postMessage(JSON.stringify(message), '*');
//     }
//   };

//   const copyCode = (code) => {
//     navigator.clipboard.writeText(code).then(() => {
//       setCopiedCode(true);
//       setTimeout(() => setCopiedCode(false), 2000);
//     }).catch(err => {
//       console.error('Failed to copy:', err);
//     });
//   };

//   const currentWidget = widgets.find(w => w.id === selectedWidget) || null;

//   useEffect(() => {
//     // Listen for messages from Flutter
//     const handleMessage = (event) => {
//       try {
//         const data = JSON.parse(event.data);
//         console.log('Received from Flutter:', data);
//       } catch (e) {
//         // Not a JSON message, ignore
//       }
//     };

//     window.addEventListener('message', handleMessage);
//     return () => window.removeEventListener('message', handleMessage);
//   }, []);

//   // Icons as SVG components
//   const CopyIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
//       <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
//     </svg>
//   );

//   const CheckIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <polyline points="20 6 9 17 4 12"></polyline>
//     </svg>
//   );

//   const CodeIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <polyline points="16 18 22 12 16 6"></polyline>
//       <polyline points="8 6 2 12 8 18"></polyline>
//     </svg>
//   );

//   const EyeIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
//       <circle cx="12" cy="12" r="3"></circle>
//     </svg>
//   );

//   const MaximizeIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
//     </svg>
//   );

//   const MinimizeIcon = () => (
//     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
//       <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
//     </svg>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//       <div className="max-w-7xl mx-auto">
//         <h1 className="text-4xl font-bold text-gray-800 mb-8">Flutter Widget Showcase</h1>
        
//         {/* Widget Selection */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
//           {widgets.map(widget => (
//             <button
//               key={widget.id}
//               onClick={() => loadWidget(widget.id, widget.config)}
//               className={`p-4 rounded-lg transition-all ${
//                 selectedWidget === widget.id
//                   ? 'bg-blue-600 text-white shadow-lg transform scale-105'
//                   : 'bg-white text-gray-700 hover:bg-blue-50 shadow-md'
//               }`}
//             >
//               <div className="font-semibold">{widget.name}</div>
//               <div className="text-xs mt-1 opacity-75 line-clamp-2">{widget.description}</div>
//             </button>
//           ))}
//         </div>

//         {/* Main Showcase Area */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           {/* Toolbar */}
//           <div className="bg-gray-800 text-white p-4 flex justify-between items-center">
//             <div className="flex items-center space-x-4">
//               <h2 className="text-xl font-semibold">
//                 {currentWidget ? currentWidget.name : 'Select a Widget'}
//               </h2>
//               {currentWidget && (
//                 <span className="text-sm text-gray-300 hidden md:block">
//                   {currentWidget.description}
//                 </span>
//               )}
//             </div>
//             {currentWidget && (
//               <div className="flex space-x-2">
//                 <button
//                   onClick={() => setShowCode(!showCode)}
//                   className="p-2 rounded hover:bg-gray-700 transition-colors"
//                   title={showCode ? 'Show Preview' : 'Show Code'}
//                 >
//                   {showCode ? <EyeIcon /> : <CodeIcon />}
//                 </button>
//                 <button
//                   onClick={() => setIsFullscreen(!isFullscreen)}
//                   className="p-2 rounded hover:bg-gray-700 transition-colors"
//                   title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
//                 >
//                   {isFullscreen ? <MinimizeIcon /> : <MaximizeIcon />}
//                 </button>
//                 {showCode && (
//                   <button
//                     onClick={() => copyCode(currentWidget.code)}
//                     className="p-2 rounded hover:bg-gray-700 transition-colors flex items-center space-x-1"
//                     title="Copy Code"
//                   >
//                     {copiedCode ? <CheckIcon /> : <CopyIcon />}
//                     <span className="text-sm">{copiedCode ? 'Copied!' : 'Copy'}</span>
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>

//           {/* Content Area */}
//           <div className={`relative ${isFullscreen ? 'h-screen' : 'h-96 md:h-[600px]'}`}>
//             {showCode && currentWidget ? (
//               <div className="h-full overflow-auto bg-gray-900 p-6">
//                 <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">
//                   <code>{currentWidget.code}</code>
//                 </pre>
//               </div>
//             ) : (
//               <div className="w-full h-full bg-gray-50 flex items-center justify-center">
//                 {currentWidget ? (
//                   <iframe
//                     ref={iframeRef}
//                     src={`${FLUTTER_APP_URL}?widget=${selectedWidget}&config=${encodeURIComponent(JSON.stringify(currentWidget.config || {}))}`}
//                     className="w-full h-full border-0"
//                     title="Flutter Widget Preview"
//                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   />
//                 ) : (
//                   <div className="text-center text-gray-500">
//                     <div className="text-6xl mb-4">📱</div>
//                     <p className="text-xl">Select a widget to preview</p>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Instructions */}
//         <div className="mt-8 bg-white rounded-lg shadow-md p-6">
//           <h3 className="text-lg font-semibold mb-3">How to Use</h3>
//           <ol className="list-decimal list-inside space-y-2 text-gray-600">
//             <li>Select a widget from the grid above to preview it</li>
//             <li>Click the code icon to view the Flutter implementation</li>
//             <li>Copy the code to use in your Flutter project</li>
//             <li>Customize the widget parameters as needed</li>
//           </ol>
          
//           <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
//             <p className="text-sm text-yellow-800">
//               <strong>Note:</strong> Update the FLUTTER_APP_URL variable to point to your deployed Flutter web app.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Index;