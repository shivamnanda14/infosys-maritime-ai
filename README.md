# FreightQuote AI — Maritime AI Copilot & Multi-Agent Logistics Platform

**Team:** Smruti Ranjan Das, Abhinaya Sama, Mehak Rana, Peddimsetti Gowri Alekya, Shivam Kumar  
**Repository:** `infosys-maritime-ai` (Milestones 1–4 Complete)

---

## Repository Structure

| Folder | Milestone Scope |
| :--- | :--- |
| `Milestone1/` | Initial problem framing, data pipeline, and core freight quoting prototype |
| `milestone 2/` | Multi-agent architecture, RBAC, approvals, and core web dashboard |
| `Milestone 3/` | Five enhanced freight simulators, Monte Carlo uncertainty analysis, Digital Twin, and Hybrid RAG Builder |
| [`Milestone4/`](Milestone4/README.md) | **Production Dockerization (`FULL`/`LITE`/`OFF` modes), 220/200 Taught Copilot Q&A, `qa.py` routing tuning, verification screenshots, and final presentation** |

---

## 1. Project Overview, Problem Statement and Objectives

FreightQuote AI is an AI-powered maritime freight management and decision-support platform designed to improve freight pricing, maritime route planning, shipment monitoring, and operational risk management. It combines specialized AI agents, machine-learning models, route calculations, live weather data, five freight simulators, Monte Carlo analysis, a Digital Twin, and an AI Copilot.

Maritime freight operations face fluctuating freight prices caused by fuel costs, carrier rates, exchange rates, port charges, and market conditions. Storms, closed maritime passages, congestion, and geopolitical disruptions can make routes unsuitable. Weather can increase transit time and demurrage; carrier outages can create capacity shortages; customs inspections and missing documents can delay clearance. A single estimated cost also fails to represent the range of possible outcomes under uncertain conditions, while maritime policies and regulations remain scattered across websites and PDF documents.

FreightQuote AI addresses these challenges through coordinated agents, data-driven predictions, configurable scenario simulations, uncertainty analysis, a Digital Twin, document-based knowledge retrieval, and hardware-adaptive Docker deployment.

### Objectives

- Automate key stages of maritime freight quote evaluation and identify suitable sea routes.
- Estimate freight prices using machine learning and operational cost factors.
- Monitor weather, congestion, carrier, customs, and documentation risks.
- Detect unusual freight quote patterns and evaluate the financial impact of disruptions.
- Enhance simulators with database-driven inputs, editable assumptions, and P10–P90 uncertainty ranges.
- Test hypothetical system-wide changes via a Digital Twin without modifying live operational data.
- Build a searchable maritime knowledge base and provide SQL-, Taught-, and RAG-based Copilot answers.
- Support human review, role-based permissions (RBAC), four-eyes approvals, audit tracking, and reproducible Docker deployment.

### Project Notebooks & Application Artifacts

| Artifact | Responsibility |
| :--- | :--- |
| **FreightQuote AI Main Application** | Freight operations, agents, database, simulators, Digital Twin, and AI Copilot |
| **FreightQuote AI RAG Builder** | Website crawling, PDF discovery, extraction, chunking, indexing, retrieval evaluation, and knowledge-base export |
| **`Milestone4/` Docker Stack** | Hardware-adaptive containerized deployment (`Dockerfile`, `docker-compose.yml`, `docker-compose.gpu.yml`, `entrypoint.sh`) |

---

## 2. Key Features and Overall System Architecture

- **Agentic freight quoting** with seven specialized quote-processing agents and five fleet-monitoring watchers.
- **Maritime route optimization** using a sea-navigation graph and Dijkstra-based navigation.
- **Machine-learning pricing & risk** for base freight rates, port congestion, and quote anomaly detection.
- **Five enhanced simulators:** Route, Quote, Carrier, Weather, and Customs with Monte Carlo uncertainty analysis.
- **Digital Twin** what-if testing against an isolated SQLite snapshot.
- **AI Copilot** combining read-only SQL analytics, Hybrid RAG (BM25 + dense embeddings + RRF + cross-encoder), and 220+ curated maritime Q&A entries.
- **Enterprise governance:** Role-based access control (5 roles), human-in-the-loop four-eyes approvals, alerts, reports, and audit logs.
- **Hardware-adaptive Docker runtime:** Automatic `FULL`, `LITE`, and `OFF` modes supporting both GPU servers and standard CPU laptops.

### Layered Architecture

| Layer | Implementation and Responsibility |
| :--- | :--- |
| **Frontend** | HTML, CSS, JavaScript; single-page, server-driven interface with dashboards, maps, charts, forms, simulators, Copilot, approvals, and reports |
| **Backend** | Python, FastAPI, and Uvicorn; API requests, freight processing, agent execution, database operations, simulations, Digital Twin, authentication, and reporting |
| **Agent Orchestration** | LangGraph organizes agent execution, conditional transitions, and replanning |
| **Data** | SQLite (WAL mode) stores shipments, quotes, rates, ports, carriers, vessels, customers, customs rules, weather, agent runs, approvals, audit records, Copilot data, and scenarios |
| **AI & Knowledge** | Scikit-learn models, Qwen2.5-Instruct, NLLB-200, multilingual MiniLM-L12 embeddings, BM25, FAISS, cross-encoder reranking, and Monte Carlo analysis |
| **Deployment & Ops** | Docker, Docker Compose, `entrypoint.sh` hardware detection, `/api/ready` health checks, and persistent volumes |

---

## 3. Technology Stack

| Category | Technologies / Purpose |
| :--- | :--- |
| **Programming & Processing** | Python 3.11, NumPy, Pandas, SciPy |
| **Frontend & Visualization** | HTML, CSS, JavaScript, Apache ECharts, Plotly, Leaflet |
| **Backend & Server** | FastAPI, Uvicorn |
| **Agent Orchestration** | LangGraph |
| **Database** | SQLite (WAL mode) |
| **Machine Learning** | Scikit-learn (Random Forest Regressor/Classifier, Isolation Forest) |
| **Route Optimization** | Dijkstra-based sea navigation (`seanav.py`) |
| **Vector & Keyword Retrieval** | FAISS, Okapi BM25 |
| **Retrieval Fusion & Reranking** | Reciprocal Rank Fusion (RRF), Cross-Encoder (`ms-marco-MiniLM-L-6-v2`) |
| **Language & Embedding Models** | Qwen2.5-Instruct, `paraphrase-multilingual-MiniLM-L12-v2` |
| **Translation & Documents** | NLLB-200, PyMuPDF, pdfplumber, ReportLab |
| **Web Crawling** | Requests, BeautifulSoup, lxml |
| **Deployment & Acceleration** | Docker, Docker Compose, Google Colab, Transformers, Accelerate, BitsAndBytes (4-bit NF4), NVIDIA GPU / CPU fallback |

---

## 4. Application Workflow and Decision Process

### Freight Quote Workflow

1. A customer submits a freight quotation request, which is stored in SQLite.
2. The **Route Agent** identifies a suitable maritime route.
3. The **Weather Agent** evaluates conditions; high weather risk triggers conditional route replanning through LangGraph.
4. The **Pricing Agent** predicts the base freight rate and calculates applicable costs.
5. The **Customs Agent** checks HS codes, customs rules, restrictions, and required documents.
6. The **Margin Agent** evaluates profitability.
7. The **Document Agent** generates shipment documents; the **Alert Agent** evaluates results and proposes relevant actions.
8. The decision engine determines whether the quote is **Approved**, **Pending Approval**, or **On Hold**; risky actions enter the human approval workflow.

### Decision Rules

- Quotes exceeding **$50,000** require Admin approval.
- Margin below **10%** requires review.
- High weather risk triggers route replanning.
- Missing customs documents place a quote **On Hold**.
- The approval workflow enforces a **four-eyes principle**: the requester cannot approve their own action, and critical actions can require additional Admin sign-off.

---

## 5. Multi-Agent Architecture and Fleet Monitoring

### Seven Quote-Processing Agents

| Quote Agent | Responsibility |
| :--- | :--- |
| **Route Agent** | Sea-lane graph and Dijkstra navigation; evaluates coastlines, canals, straits, closed passages, distance, and duration |
| **Weather Agent** | Open-Meteo forecast/marine APIs (cached in `wx_live`); samples 5 route points for wind, wave height, and severity |
| **Pricing Agent** | Random Forest Regressor estimating base lane freight rate plus fuel, carrier, port, and cargo costs |
| **Customs Agent** | Validates HS code chapter, customs rules, restricted goods, and required vs. attached documents |
| **Margin Agent** | Evaluates profitability using $P = C / (1 - M)$ and customer-tier target margins |
| **Document Agent** | Uses ReportLab to generate shipment PDFs (Bill of Lading, Packing List) |
| **Alert Agent** | Evaluates agent outputs and proposes operational actions (review, approval, replanning) |

### Five Fleet-Monitoring Watchers (60-Second Cycle)

| Fleet Watcher | Responsibility |
| :--- | :--- |
| **Route Watcher** | Monitors route-related operational disruptions |
| **Weather Watcher** | Identifies vessels exposed to high weather risk |
| **Customs Watcher** | Monitors customs holds and missing documentation |
| **Quote Watcher** | Tracks pending and held freight quotes |
| **Anomaly Watcher** | Detects unusual quote/margin patterns via Isolation Forest (price-to-base-cost ratio, margin, fuel share) |

---

## 6. Machine Learning Models, Simulators & Digital Twin

### Specialist Models & Algorithms

- **Random Forest Regressor:** Predicts base freight rates per lane.
- **Random Forest Classifier:** Predicts port congestion.
- **Isolation Forest:** Detects anomalous freight quote and margin patterns.
- **Dijkstra's Algorithm:** Calculates navigable sea routes avoiding land and closed chokepoints.
- **Monte Carlo Simulation:** Estimates P10/P50/P90 operational and financial uncertainty bands (1,000 samples / seed 42 in `sim_fq.py`; 1,500 iterations / seed 11 in `mc_sims.py`).

### Five Enhanced Freight Simulators (`sim_fq.py`)

1. **Route Simulator (`run_route`):** Evaluates chokepoint closures, storms, congestion, and fuel changes (14 knots, $0.012/tonne-nm, $120/day delay).
2. **Quote Simulator (`run_quote`):** Models fuel, carrier, FX, and elasticity impacts across the latest 400 quotes ($P(\text{win}) = 0.45 e^{-e(P/P_0 - 1)}$).
3. **Carrier Simulator (`run_carrier`):** Models carrier capacity loss, ranks alternatives by rating/on-time/cost/risk, and reassigns displaced shipments.
4. **Weather Simulator (`run_weather`):** Uses Haversine distance (Earth radius 3,440.065 nm) to estimate storm-radius vessel delays and demurrage ($900/day).
5. **Customs Simulator (`run_customs`):** Models hold rates, inspection rates, missing-document delays, storage ($180/day), and duty impacts.

### Digital Twin (`twin.py`, `twin2.py`)

Creates a temporary SQLite online-backup snapshot, redirects agent connections to the private copy, applies multi-shock hypothetical scenarios, runs agents and the Intelligence Engine, compares baseline vs. scenario outcomes, and cleans up the snapshot without altering live operational data.

---

## 7. AI Copilot, Hybrid RAG & Database Architecture

- **SQL Question Answering (`analyst.py`, `qa.py`):** Translates structured operational questions into read-only, parameterized SQLite queries so numbers are never hallucinated.
- **Hybrid RAG (`rag.py`, `FreightQuoteAI_RAG_Builder_FINAL_.ipynb`):** Combines Okapi BM25 ($k_1=1.5, b=0.75$) and dense multilingual embeddings (`paraphrase-multilingual-MiniLM-L12-v2` + FAISS), fuses rankings via Reciprocal Rank Fusion ($\text{RRF}(d) = \sum 1/(60 + \text{rank}_i(d))$), and reranks with `cross-encoder/ms-marco-MiniLM-L-6-v2`.
- **Teach Copilot (`copilot_pro.py`):** Stores verified domain Q&A pairs and synonym keywords in SQLite (`copilot_taught`), serving instant grounded answers across all hardware modes.
- **Security & RBAC (`authx.py`, `rbac.py`, `hardening.py`):** PBKDF2-SHA256 salted hashes, HTTP-only JWT cookies, progressive lockout, CSP/rate-limiting, PII masking, audit logging, and 5 roles (Customer [default self-signup], Freight Broker, Operations Manager, Auditor, Admin).

---

## 8. Milestone 4 — Dockerization, Copilot Tuning & Verification

Full details and embedded screenshots are in [`Milestone4/README.md`](Milestone4/README.md).

### Hardware-Adaptive Docker Modes

| Mode | Trigger Condition | LLM & Translation Runtime | Active Grounding | Measured Footprint |
| :--- | :--- | :--- | :--- | :--- |
| **`FULL`** | NVIDIA GPU >= 12 GB VRAM | Qwen2.5 (FP16/BF16) + NLLB-200 (FP16) | SQL + Agents + Hybrid RAG + 220 Taught Q&A | ~12–16 GB VRAM |
| **`LITE`** | NVIDIA GPU 4–11 GB VRAM or CPU >= 15 GB RAM | 4-bit NF4 GPU or GGUF Q4 CPU | SQL + Agents + Hybrid RAG + 220 Taught Q&A | ~4–6 GB VRAM / RAM |
| **`OFF`** | CPU-only laptop (< 15 GB RAM) | Disabled cleanly (`AI_MODE=OFF`) | Read-only SQL + Agents + Hybrid RAG + 220 Taught Q&A | **1.109 GiB RAM / 0.26% CPU** |

### Copilot Knowledge Expansion & Empirical Before / After Results

- Bulk-imported **`Milestone4/taught_questions.csv`** (**220 unique maritime domain Q&A pairs** across 11 categories, exceeding the 200-question target).
- Added a **concept-question guard** and expanded maritime SQL synonyms in `Milestone4/qa.py` to prevent conceptual definitions (e.g., *General Average*, *open-top/flat-rack containers*, *Incoterms*) from triggering false-positive SQL queries.

| Metric | Before Tuning (`0 / 200` Taught) | After Tuning (`220 / 200` Taught) | Impact |
| :--- | :---: | :---: | :--- |
| **Total Queries Evaluated** | 25 | 77 (cumulative) / 52 (post-tuning) | +52 verification queries |
| **Answered Rate** | **28.0%** (7 / 25) | **76.6%** cumulative (59 / 77) · **100.0%** post-tuning (52 / 52) | **+48.6 percentage points** |
| **Unanswered Rate** | **72.0%** (18 / 25) | **23.4%** cumulative (18 / 77) · **0.0%** post-tuning (0 / 52) | **-48.6 percentage points** |
| **Avg Exact SQL Latency** | 112 ms | 332 ms | Sub-second CPU response |

---

## 9. Quick Start (Docker Deployment)

### CPU / Laptop (`AUTO` or `OFF` Mode)

```bash
cd Milestone4
cp .env.example .env
docker compose up --build
```

Open **`http://localhost:8000`** and sign in with **`admin@infosys.com` / `Admin@123`**.

### NVIDIA GPU (`FULL` or `LITE` Mode)

```bash
cd Milestone4
cp .env.example .env
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up --build
```

---

## 10. Limitations & Future Work

- Demonstration vessel, shipment, carrier, and pricing-training records are simulated; production deployment requires live commercial AIS and carrier rate APIs.
- Weather freshness depends on Open-Meteo availability.
- Simulator parameters and Monte Carlo distributions should be calibrated against historical operational records.
- Future roadmap includes benchmarking `LITE`/`FULL` GPU modes on T4/A100 instances, migrating SQLite to multi-tenant PostgreSQL, and adding production TLS/observability.
