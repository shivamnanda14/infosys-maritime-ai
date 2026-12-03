# FreightQuote AI — Milestone 4 (Dockerization, Copilot Tuning & Production Readiness)

**Team:** Smruti Ranjan Das, Abhinaya Sama, Mehak Rana, Peddimsetti Gowri Alekya, Shivam Kumar  
**Application:** FreightQuote AI (`APP_KIND=Freight`) — Maritime AI Copilot & Multi-Agent Logistics Platform

---

## 1. Architecture & Hardware-Adaptive Docker Deployment

FreightQuote AI runs as a reproducible FastAPI + SQLite + Hybrid RAG container (`python:3.11-slim`) that automatically adapts its AI runtime (`entrypoint.sh` + `gpu.py`) to the host machine's hardware:

| Mode | Trigger Condition | LLM & Translation Runtime | Active Grounding & Search | Measured Footprint |
| :--- | :--- | :--- | :--- | :--- |
| **`FULL`** | NVIDIA GPU >= 12 GB VRAM | Qwen2.5 (FP16/BF16) + NLLB-200 (FP16) | SQL + Agents + Hybrid RAG + 220 Taught Q&A | GPU VRAM (~12–16 GB) |
| **`LITE`** | NVIDIA GPU 4–11 GB VRAM or CPU >= 15 GB RAM | 4-bit NF4 GPU quantization or GGUF Q4 CPU | SQL + Agents + Hybrid RAG + 220 Taught Q&A | ~4–6 GB VRAM / RAM |
| **`OFF`** | CPU-only laptop (< 15 GB RAM) | Disabled cleanly (`AI_MODE=OFF`) | Read-only SQL + Agents + Hybrid RAG + 220 Taught Q&A | **1.109 GiB RAM / 0.26% CPU** |

### Quick Start (CPU / Laptop `OFF` or `AUTO` Mode)

```bash
cd "Milestone 4"
cp .env.example .env
docker compose up --build
```

Open **`http://localhost:8000`** and sign in with **`admin@infosys.com` / `Admin@123`**.

For NVIDIA GPU machines, run:

```bash
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up --build
```

---

## 2. Copilot Knowledge Expansion (`220 / 200` Taught Questions)

Curated and bulk-imported **`taught_questions.csv`** (**220 unique maritime domain Q&A pairs** with synonym keywords, exceeding the 200-question target) across 11 core freight categories:

- Incoterms 2020 (25) • Customs & HS Codes (25) • Freight Rates & Surcharges (25)
- Shipping Documents (20) • Container & Cargo Types (20) • Ports & Congestion (20)
- Weather & Route Risk (20) • Platform & KPI Definitions (20)
- Demurrage & Detention (15) • Marine Insurance (15) • Trade Finance (15)

---

## 3. Intent Routing Tuning & Empirical Before / After Evaluation

1. **Concept-Guard Tuning (`qa.py`):** Added a domain-definition guard so conceptual maritime questions (e.g., *General Average*, *open-top/flat-rack containers*, *Incoterms*, *demurrage*, *VGM*) bypass false-positive SQL keyword triggers and route directly to verified Taught Answers and Hybrid RAG.
2. **Maritime SQL Synonym Expansion (`qa.py`):** Expanded live SQL column synonyms (`busiest`, `bottleneck`, `dwell time`, `profit margin`, `freight cost`) for accurate parameterized queries.

| Metric | Before Tuning (`0 / 200` Taught) | After Tuning (`220 / 200` Taught) | Impact |
| :--- | :---: | :---: | :---: |
| **Total Queries Evaluated** | 25 | 77 (cumulative) / 52 (post-tuning) | +52 verification queries |
| **Answered Rate** | **28.0%** (7 / 25) | **76.6%** cumulative (59 / 77) · **100.0%** post-tuning (52 / 52) | **+48.6 percentage points** |
| **Unanswered Rate** | **72.0%** (18 / 25) | **23.4%** cumulative (18 / 77) · **0.0%** post-tuning (0 / 52) | **-48.6 percentage points** |
| **Avg Exact SQL Latency** | 112 ms | 332 ms | Sub-second CPU response |

---

## 4. Verification Screenshots

| Screenshot | Description |
| :--- | :--- |
| ![Docker Startup](screenshots/01_docker_up.jpg.png) | **`01_docker_up.jpg.png`** — `docker compose up` running in `OFF` mode with `200 OK` `/api/ready` health checks |
| ![System Check](screenshots/02_system_check_off.jpg.png) | **`02_system_check_off.jpg.png`** — Admin → System check verifying `AI_MODE=OFF`, LLM/NLLB disabled, and 0 critical errors |
| ![Teach Copilot 220](screenshots/03_teach_copilot_200.jpg.png) | **`03_teach_copilot_200.jpg.png`** — Admin → Teach Copilot showing `220 / 200` taught questions and `25/25` test pass rate |
| ![Live Copilot Q&A](screenshots/04_copilot_qa_off.jpg.png) | **`04_copilot_qa_off.jpg.png`** — AI Copilot answering both a taught definition (`0.0s`) and a live SQL congestion query with chart |
| ![Insights Before](screenshots/05a_copilot_insights_before.jpg.png) | **`05a_copilot_insights_before.jpg.png`** — Copilot Insights baseline before tuning (`28%` answered, `72%` unanswered) |
| ![Insights After](screenshots/05b_copilot_insights_after.jpg.png) | **`05b_copilot_insights_after.jpg.png`** — Copilot Insights after tuning (`76.6%` cumulative answered, `51` taught hits) |
