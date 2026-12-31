export const jobs = [
  [
    "CVS Health",
    "Gen AI Forward Deployed Engineer",
    "Aug 2024 – Present",
    "I work alongside call-center supervisors and clinical pharmacists to identify where agents lose time. I built an assistant that cites plan documents and checks eligibility, helping agents resolve calls faster.",
  ],
  [
    "AQMD",
    "AI Engineer",
    "Aug 2022 – Jul 2024",
    "I took a semantic search prototype from SageMaker to a production assistant on Amazon Bedrock. Permitting staff piloted the system and used it to find applicable air quality rules faster.",
  ],
  [
    "Fiserv",
    "ML Engineer",
    "May 2020 – Jul 2022",
    "I built streaming features and deployed fraud models for bank clients. Model optimization cut inference latency by more than half, and staged releases kept scoring online during updates.",
  ],
  [
    "Costco",
    "Senior Python Data Scientist",
    "Feb 2019 – Apr 2020",
    "I forecast weekly sales by item and warehouse. Backtesting against two years of sales and comparing matched warehouses helped reduce stockouts and excess perishable inventory.",
  ],
  [
    "Apollo Health",
    "Python Developer",
    "Jun 2015 – Aug 2018",
    "I built a Django portal where patients could book appointments, read lab results and download prescriptions. HL7 integrations connected hospital systems and reduced calls to the front desk.",
  ],
];
export const projects = [
  [
    "Pharmacy benefits assistant",
    "Azure OpenAI · LangChain · MCP",
    "Call-center agents needed answers they could check against the member’s plan.",
    "I separated retrieval, safety checks and generation into FastAPI services connected by Kafka. MCP tools supplied formulary, eligibility and claims information.",
    "Cited answers reduced average call handling time. I tested response quality against questions validated by pharmacists.",
  ],
  [
    "Air quality permit research",
    "AWS Bedrock · Claude · OpenSearch",
    "Permit reviewers needed to trace regulatory answers back to the exact rules.",
    "I combined semantic retrieval with Claude and split ingestion, search and generation across AWS Lambda functions. I evaluated relevance and faithfulness with Ragas and TruLens.",
    "Reviewers spent less time researching rules for each permit and could verify answers against cited sources.",
  ],
  [
    "Real-time fraud detection",
    "PyTorch · XGBoost · NVIDIA Triton",
    "Banks needed to catch fraudulent payments without delaying legitimate purchases.",
    "I built spending features from transaction and device data with Apache Beam. I optimized model serving with ONNX and TensorRT and used shadow deployments to compare releases.",
    "The platform reduced fraud losses and false declines while keeping 99th-percentile scoring latency under 40 milliseconds.",
  ],
];
export const skills = [
  [
    "Generative AI",
    "Azure OpenAI, Amazon Bedrock, LangGraph, MCP, RAG, hybrid search, LoRA, Ragas",
  ],
  [
    "Machine learning",
    "PyTorch, XGBoost, LightGBM, scikit-learn, MLflow, ONNX, TensorRT",
  ],
  [
    "Software & data",
    "Python, TypeScript, SQL, FastAPI, Django, Kafka, PySpark, Databricks",
  ],
  [
    "Cloud & operations",
    "Azure, AWS, Google Cloud, Docker, Kubernetes, Terraform, GitHub Actions, Datadog",
  ],
];
