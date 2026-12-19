// Featured projects include an image. All entries are searchable, including technologies.
const projects = [
  {
    id: 'federated', name: 'Federated chest X-ray analysis', topic: 'Healthcare AI',
    image: 'federated', repo: 'health-ai-federated-learning-client', doi: '11794795',
    stack: ['Python', 'PyTorch', 'PySide6', 'DenseNet121', 'SQLite', 'Grad-CAM'],
    summary: 'Training a pneumonia classifier across simulated hospitals while keeping X-rays local.',
    body: [
      'I built a desktop simulator that splits a public chest X-ray dataset among virtual hospitals. Some sites have fewer images or a much higher proportion of pneumonia cases. Each site trains locally, then contributes a model update.',
      'We compared FedAvg and FedProx against independent local training and a centrally trained baseline. In our experiments, collaboration improved on training in isolation and approached the centralized result.',
      'The interface tracks performance across rounds and uses Grad-CAM to highlight regions associated with a prediction. The experiment studies data locality. It doesn’t establish clinical validity or formal privacy guarantees.'
    ]
  },
  {
    id: 'engage', name: 'EngageSense AI', topic: 'Computer vision',
    image: 'engage', repo: 'Student-Engagement-Detection-System-using-Head-pose-and-Eye-Gaze-', doi: '11794728',
    stack: ['Python', 'Dlib', 'MediaPipe', 'OpenCV'],
    summary: 'A CPU-based vision system that estimates visible signs of engagement from head pose and gaze.',
    body: [
      'We wanted an approach to online learning analytics where a person could trace each classification back to an observable cue. I combined head orientation from Dlib with gaze estimates from MediaPipe and applied a three-level scoring rule.',
      'On 1,000 manually labeled frames, the system matched the annotations in 82.2% of cases. It processed about 25 frames per second on an Intel Core i7-11800H.',
      'Looking away from a screen can mean many things. These labels describe visible behavior and should be interpreted cautiously.'
    ]
  },
  {
    id: 'drive', name: 'DriveSafe', topic: 'Embedded systems',
    image: 'drive', repo: 'DriveSafe', stack: ['Python', 'YOLOv8', 'PyQt5', 'OpenCV', 'MQTT', 'ESP32'],
    summary: 'A driver monitoring prototype that turns visual cues into buzzer and LED alerts.',
    body: [
      'A phone in view, prolonged eye closure, and a head turned away from the road are different signals. I combined object detection, eye aspect ratio, and head pose in one webcam pipeline.',
      'The desktop view shows which cues are active. MQTT carries warning events to an ESP32, which triggers a physical LED and buzzer. This was a prototype for studying the path from camera input to hardware response.'
    ]
  },
  {
    id: 'signbridge', name: 'SignBridge', topic: 'Computer vision',
    image: 'signbridge', repo: 'SignBridge', stack: ['Python', 'FastAPI', 'Hand tracking', 'Speech recognition'],
    summary: 'A two-way communication prototype for fingerspelling, speech transcription, and sign clips.',
    body: [
      'I co-developed a local tool that supports two directions of communication. A signer can enter text using ASL alphabet gestures, with word suggestions to reduce the number of letters needed.',
      'In the other direction, the tool transcribes speech or accepts typed text and retrieves matching sign clips. Its vocabulary is bounded by the gestures and clips it supports.'
    ]
  },
  {
    id: 'medxfer', name: 'MedXfer', topic: 'Healthcare AI',
    repo: 'TransferLearning', stack: ['Python', 'ResNet-18', 'Transfer learning', 'FastAPI', 'React'],
    summary: 'Chest X-ray classification from a pretrained network to a web interface.',
    body: [
      'I adapted a ResNet-18 model pretrained on ImageNet to distinguish normal chest X-rays from those labeled for pneumonia. I connected the trained model to an inference API and a web interface.',
      'In the project’s test split, accuracy reached 84.1% with an AUROC of 0.936. These are dataset-specific research results. The prototype is for education and has no clinical use.'
    ]
  },
  {
    id: 'digital-twin', name: 'Healthcare digital twin', topic: 'Healthcare AI',
    detailImage: 'twin', status: 'BAU research internship', stack: ['Node.js', 'MySQL', 'MongoDB', 'Spline', 'OpenRouter'],
    summary: 'A single view of records from three simulated hospitals, with interactive anatomy models.',
    body: [
      'During a research internship at Beirut Arab University, I co-developed a platform for exploring records distributed across three hospital databases. The prototype combined relational and document storage.',
      'I integrated an AI assistant that works with retrieved records and added interactive models of the heart, lungs, and liver. I also worked on role-based access and documented the data flows and architecture.'
    ]
  },
  {
    id: 'cognicheck', name: 'CogniCheck', topic: 'Language models', repo: 'cognicheck',
    stack: ['Python', 'FastAPI', 'Embeddings', 'LLM evaluation'],
    summary: 'Detecting contradictory memories in conversations with AI game characters.',
    body: [
      'What happens when a game character remembers two incompatible versions of the same event? CogniCheck combines semantic similarity and explicit rules to flag conflicts before asking a language model to intervene.',
      'The evaluation compares alternative versions of the pipeline across multiple runs, measuring consistency, false positives, latency, and the number of model calls.'
    ]
  },
  {
    id: 'emo', name: 'EMO v2', topic: 'Language models', repo: 'EMO',
    stack: ['Python', 'FastAPI', 'LLM', 'RAG', 'ChromaDB'],
    summary: 'A cinema chatbot that uses mood and conversation history to recommend films.',
    body: [
      'A request for a film often starts with a feeling. EMO interprets that cue together with a viewer’s earlier choices, retrieves possible matches, and reorders them before composing a reply.',
      'The system uses four layers of memory, from the current exchange to longer-term preferences, to keep recommendations consistent across a conversation.'
    ]
  },
  {
    id: 'door', name: 'Smart door security system', topic: 'Embedded systems', repo: 'Smart-Door-Security-System',
    stack: ['Python', 'C++', 'ESP8266', 'OpenCV', 'MQTT', 'Telegram'],
    summary: 'Visitor detection and remote door control with a microcontroller and a camera.',
    body: [
      'An ultrasonic sensor detects an arriving visitor. A Python vision module checks the camera feed, while an ESP8266 coordinates the door mechanism, buttons, lights, and buzzer.',
      'MQTT links the software and controller. The prototype also supports visitor notifications and remote authorization through Telegram.'
    ]
  },
  {
    id: 'medblock', name: 'HealthChain / MedBlock AI', topic: 'Software', repo: 'smart-contract',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL', 'Solidity', 'Hardhat'],
    summary: 'A local simulation of healthcare insurance claims and smart contracts.',
    body: [
      'Our team built a simulator for exploring how a claim moves between patients, clinicians, hospitals, and insurance providers. An operator can generate synthetic records and work through a scenario step by step.',
      'A Next.js interface and NestJS API connect a PostgreSQL database to smart contracts on a local Ethereum network. Docker brings the components up together for demonstrations.'
    ]
  },
  {
    id: 'visulang', name: 'VisuLang', topic: 'Software', repo: 'VisuLang-a-visual-compiler-prototype-',
    demo: 'https://hadi-mostafa-27.github.io/VisuLang-a-visual-compiler-prototype-/',
    stack: ['Python', 'MiniLang', 'Compilers', 'Visualization'],
    summary: 'An interactive playground showing how a compiler turns source code into instructions.',
    body: [
      'I built a way to watch a small program move through a compiler. Each stage exposes a different representation of the same input, from tokens and a syntax tree to semantic checks and generated code.',
      'Changing the source in the playground makes it possible to compare intermediate results and see exactly where an error first appears.'
    ]
  },
  {
    id: 'simulator', name: 'Crypto-LAB · Hybrid encryption simulator', topic: 'Software', repo: 'Cryptography-in-ransomeware',
    stack: ['Python', 'Applied cryptography', 'Data recovery'],
    summary: 'An educational demonstration of file protection and recovery.',
    body: [
      'This coursework project illustrates the roles of symmetric and asymmetric encryption in a file protection workflow. It includes a backup and restore exercise to demonstrate why key management matters for recovery.'
    ]
  },
  {
    id:'faces', name:'Face detection & recognition', topic:'Computer vision',
    stack:['Python','OpenCV','Haar cascades','LBPH'],
    summary:'A face recognition pipeline that can flag an uncertain match.',
    body:['I used Haar cascades to locate faces and trained a local binary patterns histogram (LBPH) model to recognize six enrolled participants.','I resized the training images, equalized their histograms and added horizontally flipped samples. The application displays a confidence-based label for each detection, including uncertain or unknown results.']
  },
  {
    id:'sift', name:'Visual localization & drone routes', topic:'Computer vision',
    stack:['Python','OpenCV','SIFT','RANSAC','PyQt6'],
    summary:'Matching ground-level images to a map and plotting a simulated flight path.',
    body:['I built a PyQt6 app that finds distinctive features in each camera image and matches them to a reference map using SIFT.','After filtering ambiguous matches with Lowe’s ratio test, I estimated a homography with RANSAC. The map displays each estimated location as a pin and animates the simulated drone along the route.']
  },
  {
    id:'flow', name:'Optical flow motion tracking', topic:'Computer vision',
    stack:['OpenCV','Python','Lucas–Kanade','Farnebäck','MOG2'],
    summary:'Comparing how individual points and entire regions move across video frames.',
    body:['I tracked Shi–Tomasi corners with Lucas–Kanade optical flow and compared their trajectories with a dense Farnebäck motion map.','I also used MOG2 background subtraction to separate moving objects from the scene. The overlays make it easier to compare which movements each method captures.']
  },
  {
    id:'access', name:'Microprocessor access control', topic:'Embedded systems',
    stack:['Digital I/O','DIP switches','LCD','Microprocessors'],
    summary:'A breadboard prototype with two-stage ID and password verification.',
    body:['I assembled a circuit that guides a user through ID and password checks on a 16×2 LCD. DIP switches set the binary input and push buttons confirm each step.','I wired a seven-segment display, LEDs and supporting logic to give immediate feedback as the user moves through the verification sequence.']
  },
  {
    id:'sorting', name:'Bogo Sort vs. Merge Sort', topic:'Software',
    stack:['Python','Matplotlib','Algorithms'],
    summary:'An animated comparison of repeated shuffling and recursive sorting.',
    body:['For a team lab, we visualized two sorting algorithms in Python with Matplotlib. Each step shows how the values change as Bogo Sort shuffles them or Merge Sort combines smaller sorted groups.','Watching both methods work on the same problem makes the difference in their efficiency visible.']
  }
];
