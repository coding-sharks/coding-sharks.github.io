---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# 👋 About Me

I am currently a final-year Master's student at the College of Computing and Data Science, Nanyang Technological University (NTU), supervised by Prof. [Eng Siong Chng](https://scholar.google.com/citations?hl=en&user=FJodrCcAAAAJ). Before that, I received my B.Eng. in Computer Science and Technology from Jinan University in 2025, through an English-taught program.

My research focuses on speech large language models (Speech LLMs) and reinforcement learning (RL), with an emphasis on controllable and expressive speech generation and full-duplex spoken dialogue. My recent work covers interruption and backchannel handling in full-duplex speech models, paralinguistic-aware ASR, and expressive speech editing. My long-term goal is to build paralinguistic-aware spoken dialogue systems that listen, respond, and express themselves as naturally as humans do.

<div class="callout">📢 I enjoy talking to and learning from different people, whether it’s about research plans, career development, or life in general. I’m also open to academic collaboration opportunities. Please feel free to contact me at <a href="mailto:guoqiang002@e.ntu.edu.sg">guoqiang002@e.ntu.edu.sg</a> if you are interested!</div>

# 📖 Education

<div class="edu">
  <div class="edu__row">
    <div class="edu__main"><div class="edu__school">Nanyang Technological University (NTU)</div><div class="edu__deg">M.Eng. in Computer Science · Supervisor: Prof. Eng Siong Chng</div></div>
    <div class="date">08/2025 – 06/2027</div>
  </div>
  <div class="edu__row">
    <div class="edu__main"><div class="edu__school">Jinan University (JNU)</div><div class="edu__deg">B.Eng. in Computer Science and Technology · Supervisor: Prof. Yujuan Quan</div></div>
    <div class="date">09/2021 – 06/2025</div>
  </div>
</div>

# 📝 Publications

<div class="pub-card">
  <a class="pub-card__img" href="https://arxiv.org/abs/2610.35581"><img src="images/papers/fd.png" alt="Window likelihood vs. GRPO for in-window stop decisions"></a>
  <div class="pub-card__body">
    <span class="badge-v preprint">arXiv 2026</span>
    <a class="pub__title" href="https://arxiv.org/abs/2610.35581">Integrate the Reward, Don't Sample It: Window Likelihood for Interruptions and Backchannels in Full-Duplex Speech Models</a>
    <div class="pub__authors"><b>Guoqiang Hu</b>, Lichao Zhang, Yizhou Peng, Yuhao Luo, Haifeng Hu, Zhongqian Sun, Wei Yang, Eng Siong Chng</div>
    <div class="pub__tldr">Instead of sampling the reward like GRPO, window likelihood integrates over the model's stop decisions, so the probability of the correct outcome is computed exactly. Across four open full-duplex models on HumDial-FDBench, it gives the best F1 and lowers both error rates.</div>
    <div class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2610.35581">arXiv</a><a class="pub-btn" href="https://arxiv.org/pdf/2610.35581">PDF</a></div>
  </div>
</div>

<div class="pub-card">
  <a class="pub-card__img" href="https://arxiv.org/abs/2611.35660"><img src="images/papers/nv.png" alt="Loss gap and realization change for tag-contrastive guidance"></a>
  <div class="pub-card__body">
    <span class="badge-v preprint">arXiv 2026</span>
    <a class="pub__title" href="https://arxiv.org/abs/2611.35660">Where More Than Which: Distilling Tag-Contrastive Guidance for Non-Verbal Vocalizations</a>
    <div class="pub__authors"><b>Guoqiang Hu</b>, Yizhou Peng, Changsong Liu, Yi-Wen Chao, Yuxi Wang, Yihao Wu, Mengjun Wu, Qianen Zhang, Chenyang Lyu, Eng Siong Chng</div>
    <div class="pub__tldr">Tag-contrastive guidance compares predictions for two texts that differ only at the vocalization tag, and is distilled into the flow-matching target. It raises NV class realization from 40.6% to 50.5%, and listeners preferred it 48% vs. 15%.</div>
    <div class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2611.35660">arXiv</a><a class="pub-btn" href="https://arxiv.org/pdf/2611.35660">PDF</a><a class="pub-btn" href="https://coding-sharks.github.io/TCG-VoxCPM2-demo/">Demo</a></div>
  </div>
</div>

<ul class="pub-list">
  <li class="pub">
    <div><span class="badge-v conf">ISCSLP 2026</span><a class="pub__title" href="https://arxiv.org/abs/2611.35670">Preserving Pretrained Expert Routing for Paralinguistic-Aware ASR: A System Description for Track 1 of the NVVSpeech Challenge 2026</a></div>
    <div class="pub__authors"><b>Guoqiang Hu</b>, Chen Geng, Eng Siong Chng<span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2611.35670">arXiv</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v conf">WAICA 2026</span><a class="pub__title" href="https://arxiv.org/abs/2511.00850">MULTI-Bench: A Multi-Turn Interactive Benchmark for Assessing Emotional Intelligence Ability of Spoken Dialogue Models</a></div>
    <div class="pub__authors">Yayue Deng*, <b>Guoqiang Hu*</b>, Haiyang Sun, Xiangyu Zhang, Haoyang Zhang, Fei Tian, Xuerui Yang, Gang Yu, Eng Siong Chng<span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2511.00850">arXiv</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v conf">IJCAI 2024</span><a class="pub__title" href="https://arxiv.org/abs/2406.00497">Recent Advances in End-to-End Simultaneous Speech Translation</a></div>
    <div class="pub__authors">Xiaoqian Liu, <b>Guoqiang Hu</b>, Yangfan Du, Erfeng He, Yingfeng Luo, Chen Xu, Tong Xiao, Jingbo Zhu<span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2406.00497">arXiv</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v conf">Interspeech 2024</span><a class="pub__title" href="https://arxiv.org/abs/2406.10052">Simul-Whisper: Attention-Guided Streaming Whisper with Truncation Detection</a></div>
    <div class="pub__authors">Haoyu Wang*, <b>Guoqiang Hu*</b>, Guodong Lin, Wei-Qiang Zhang, Jian Li<span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2406.10052">arXiv</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v conf">IALP 2024</span><a class="pub__title" href="https://ieeexplore.ieee.org/abstract/document/10661192">A Mel Spectrogram Enhancement Paradigm Based on CWT in Speech Synthesis</a></div>
    <div class="pub__authors"><b>Guoqiang Hu</b>, Huaning Tan, Ruilai Li<span class="pub__links"><a class="pub-btn" href="https://ieeexplore.ieee.org/abstract/document/10661192">IEEE</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v journal">EURASIP JASP</span><a class="pub__title" href="https://link.springer.com/article/10.1186/s13634-023-01096-x">A Multi-Task Learning Speech Synthesis Optimization Method Based on CWT: A Case Study of Tacotron2</a></div>
    <div class="pub__authors"><b>Guoqiang Hu</b>, Zhuofan Ruan, Wenqiu Guo, Yujuan Quan<span class="pub__links"><a class="pub-btn" href="https://link.springer.com/article/10.1186/s13634-023-01096-x">Springer</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v conf">ICBDT 2022</span><a class="pub__title" href="https://dl.acm.org/doi/abs/10.1145/3565291.3565309">Feature Selection Methods for High-Dimensional Biomedical Time-to-Event Data: A Review</a></div>
    <div class="pub__authors">Huaning Tan, Chutong Deng, Shaobo Chen, Qianlin Luo, <b>Guoqiang Hu</b>, Yujuan Quan<span class="pub__links"><a class="pub-btn" href="https://dl.acm.org/doi/abs/10.1145/3565291.3565309">ACM</a></span></div>
  </li>
</ul>

<p class="pub-note">* denotes equal contribution.</p>

# 🔍 Technical Reports

<div class="pub-card pub-card--wide">
  <a class="pub-card__img" href="https://arxiv.org/abs/2511.03601"><img src="images/papers/editx.png" alt="Step-Audio-EditX architecture overview"></a>
  <div class="pub-card__body">
    <span class="badge-v report">StepFun</span>
    <a class="pub__title" href="https://arxiv.org/abs/2511.03601">Step-Audio-EditX Technical Report</a>
    <div class="pub__authors">Chao Yan, Boyong Wu, Peng Yang, Pengfei Tan, <b>Guoqiang Hu</b>, Yuxin Zhang, Xiangyu (Tony) Zhang, Fei Tian, Xuerui Yang, Xiangyu Zhang, Daxin Jiang, Gang Yu</div>
    <div class="pub__tldr"><b>Core contributor:</b> independently developed the extended editing capabilities: paralinguistic editing, lexical deletion and denoising.</div>
    <div class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2511.03601">arXiv</a><a class="pub-btn" href="https://github.com/stepfun-ai/Step-Audio-EditX">Code</a><a class="pub-btn" href="https://huggingface.co/stepfun-ai/Step-Audio-EditX">Model</a><span class="stat">★ 1000+ GitHub stars</span><span class="stat">⬇ 200k+ downloads</span></div>
  </div>
</div>

<ul class="pub-list">
  <li class="pub">
    <div><span class="badge-v report">StepFun</span><a class="pub__title" href="https://arxiv.org/abs/2605.23463">Step-Audio 2.5 Technical Report</a></div>
    <div class="pub__authors"><b>StepFun Audio Team</b><span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2605.23463">arXiv</a></span></div>
  </li>
  <li class="pub">
    <div><span class="badge-v report">StepFun</span><a class="pub__title" href="https://arxiv.org/abs/2507.16632">Step-Audio 2 Technical Report</a></div>
    <div class="pub__authors"><b>StepFun Audio Team</b><span class="pub__links"><a class="pub-btn" href="https://arxiv.org/abs/2507.16632">arXiv</a></span></div>
  </li>
</ul>

# 💻 Internships and Collaboration

<ul class="timeline">
  <li>
    <div class="tl__head"><span class="tl__org">Tencent</span><span class="tl__unit">AIPD, TEG</span><span class="date">06/2026 – present</span></div>
    <div class="tl__role">Research Intern (Project UP Talent Program) · Supervisors: Haifeng Hu &amp; Lichao Zhang</div>
    <div class="tl__desc">Full-duplex speech models.</div>
  </li>
  <li>
    <div class="tl__head"><span class="tl__org">StepFun</span><span class="tl__unit">Audio Team</span><span class="date">06/2025 – 06/2026</span></div>
    <div class="tl__role">Research Intern · Supervisors: Chao Yan &amp; Fei Tian</div>
    <div class="tl__desc">Speech editing and paralinguistic-aware SDM evaluation.</div>
  </li>
  <li>
    <div class="tl__head"><span class="tl__org">Gerzz Interactive</span><span class="tl__unit">Speech Group</span><span class="date">09/2024 – 01/2025</span></div>
    <div class="tl__role">Algorithm Intern · Supervisor: Ying Xu</div>
    <div class="tl__desc">Speech translation.</div>
  </li>
  <li>
    <div class="tl__head"><span class="tl__org">Tsinghua University</span><span class="tl__unit">SAT Lab</span><span class="date">12/2023 – 03/2024</span></div>
    <div class="tl__role">Research Intern · Supervisor: Wei-Qiang Zhang</div>
    <div class="tl__desc">Training-free methods for streaming ASR.</div>
  </li>
  <li>
    <div class="tl__head"><span class="tl__org">Northeastern University</span><span class="tl__unit">NLP Lab</span><span class="date">07/2023 – 05/2025</span></div>
    <div class="tl__role">Research Intern &amp; Bachelor's thesis project · Supervisor: Tong Xiao</div>
    <div class="tl__desc">Simultaneous speech translation.</div>
  </li>
</ul>

# 🧑‍🔬 Services

<ul class="dated-list">
  <li><span><b>Reviewer:</b> IJCAI (2025, 2026), APSIPA (2026), IALP (2026)</span></li>
</ul>

# 🎖 Honors and Awards

<ul class="dated-list">
  <li><span>Outstanding Undergraduate Thesis Award of Jinan University (Top 1%)</span><span class="date">06/2025</span></li>
  <li><span>Academic Star of Jinan University International School (Top 1%)</span><span class="date">12/2024</span></li>
  <li><span>Tsang Hin-chi Scholarship for Excellent Students (Top 1%)</span><span class="date">06/2023 – 06/2025</span></li>
  <li><span>Excellent Intern in Speech Program Organized by ASLP Lab</span><span class="date">09/2023</span></li>
  <li><span>Outstanding Class President Honors of Jinan University</span><span class="date">11/2024</span></li>
</ul>

<div id="visitor-globe" class="vglobe">
  <svg role="img" aria-label="Globe showing where visitors come from"></svg>
  <div class="vglobe__caption">Loading visitor stats…</div>
  <div class="vglobe__tip"></div>
</div>
<script src="assets/vendor/d3.v7.9.0.min.js"></script>
<script src="assets/vendor/topojson-client.v3.1.0.min.js"></script>
<script src="assets/js/visitor-globe.js"></script>
