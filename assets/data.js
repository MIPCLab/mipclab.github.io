// Each pair contains the Chinese and English versions of the same text.
const lab = ['多域智能感知与认知实验室','Multi-domain Intelligent Perception and Cognition Laboratory'];
const university = ['西北工业大学','Northwestern Polytechnical University'];
const school = ['电子信息学院','School of Electronics and Information'];
const github = 'https://github.com/MIPCLab';
const pages = {
  home:['首页','Home'], people:['团队成员','People'], research:['研究方向','Research'],
  papers:['学术论文','Publications'], resources:['开源资源','Resources'],
  life:['团队风采','Lab Life'], news:['团队动态','News'], join:['加入我们','Join Us']
};
const faculty = [
  {name:['蒋雯','Wen Jiang'],profile:'jiangwen',focus:['多源信息融合、不确定人工智能、遥感图像处理与智能算法安全','Information fusion, uncertainty in AI, remote sensing and AI security']},
  {name:['耿杰','Jie Geng'],profile:'gengjie',focus:['计算机视觉、弱监督学习与多模态遥感智能解译','Computer vision, weakly supervised learning and multimodal remote sensing']},
  {name:['邓鑫洋','Xinyang Deng'],profile:'3E08BF9595EB4A91BF3458B73B0F3DDF',focus:['证据理论、复杂环境感知、智能算法安全与大模型应用','Evidence theory, perception in complex environments, AI security and large models']},
  {name:['周千里','Qianli Zhou'],profile:'zhouqianli',focus:['多域信息感知与融合、经典和量子不确定信息处理、低空无人机感知、世界模型、大模型与智能体安全','Multi-domain perception and fusion, classical and quantum uncertainty processing, low-altitude UAV perception, world models, and LLM and agent safety']},
  {name:['黄宇波','Yubo Huang'],profile:'huangyubo',focus:['数值天气模式计算加速、无人系统感知与控制、强化学习智能决策、具身世界建模、无人机与无人艇协同','High-performance computing for numerical weather prediction, autonomous perception and control, reinforcement learning for intelligent decision-making, embodied world models, and UAV–USV collaboration']},
  {name:['聂来森','Laisen Nie'],profile:'nielaisen',focus:['跨域通信组网、网络流量测量与预测、网络安全','Cross-domain networking, traffic measurement and prediction, and network security']}
];
const topics = [
  {id:'fusion',title:['多源信息融合','Multi-source Information Fusion'],
   desc:['当不同传感器给出的观测不一致时，如何判断哪些信息更可靠？研究多源证据的表示、冲突度量与融合方法，支持复杂环境下的感知与决策。','How can a system weigh conflicting observations? We study evidence representation, conflict measurement and fusion for perception and decision-making in complex environments.']},
  {id:'uncertainty',title:['不确定性量化与推理','Uncertainty Quantification and Reasoning'],
   desc:['研究信息缺失、噪声和证据冲突带来的不确定性，利用信度函数、粒计算等方法刻画模型判断的可信程度。','We use belief functions and granular computing to study uncertainty from noise, missing observations and conflicting evidence, and to assess confidence in model predictions.']},
  {id:'quantum',title:['量子信息处理与推理','Quantum Information and Reasoning'],
   desc:['围绕不确定信息的表示与更新，探索如何在量子电路中实现信度函数建模、证据融合与推理。','We explore how quantum circuits can represent and update uncertain information through belief functions, evidence fusion and inference.'],source:'https://dianzi.nwpu.edu.cn/info/1441/38721.htm',label:['信息融合新范式：量子电路上的不确定性推理方法','Uncertainty reasoning on quantum circuits']},
  {id:'remote',title:['多模态遥感解译','Multimodal Remote Sensing'],
   desc:['结合光学、雷达等遥感观测，研究不同分辨率、模态缺失及标注有限条件下的地物识别、语义分割和目标分类。','We combine optical and radar observations to classify objects and segment land cover under mismatched resolutions, missing modalities and limited annotations.']},
  {id:'uav',title:['低空无人机感知','Low-altitude UAV Perception'],
   desc:['面向低空无人机的空天信息处理，关注多源观测融合，以及在视角变化、观测不完整时如何量化感知结果的不确定性。','This topic connects aerospace information processing and low-altitude UAV perception, with an emphasis on combining observations and estimating uncertainty as viewpoints and coverage change.']},
  {id:'control',title:['气象预测与无人系统控制','Weather Prediction and Autonomous Systems Control'],
   desc:['研究如何利用高性能算法加速数值天气模式计算，并结合深度学习天气预测与超分辨率方法，为飞行器实时航迹规划提供更精细的气象信息。在动态海况下，研究无人机与无人艇的协同决策、移动平台起降和避碰，探索强化学习与模型预测控制的应用。','We develop high-performance algorithms to accelerate numerical weather models and study how deep learning forecasts and super-resolution can inform real-time aircraft routing. At sea, we explore reinforcement learning and model predictive control for coordinated decisions, moving-platform landings and collision avoidance.']},
  {id:'safety',title:['智能算法与大模型安全','AI and Large Model Safety'],
   desc:['研究输入扰动如何影响智能模型的判断，关注对抗样本迁移、模型鲁棒性和大语言模型的安全评估。','We examine how input perturbations change model behavior, including adversarial transfer, robustness and safety evaluation for large language models.'],source:'https://doi.org/10.12263/DZXB.20260011',label:['基于多视角置信度融合的对抗样本迁移性提升方法','Adversarial transfer through multi-view confidence fusion']},
  {id:'world',title:['智能体与世界模型','Agents and World Models'],
   desc:['探索智能体如何从观测中学习环境变化规律，利用世界模型预测行动后果，为具身智能与协同决策提供依据。','We explore how agents can learn environmental dynamics from observations and use world models to predict action outcomes for embodied and collaborative decisions.']},
  {id:'network',title:['跨域通信与网络安全','Cross-domain Networks and Security'],
   desc:['面向动态自组织网络，研究跨域通信组网、流量测量与预测，以及网络运行中的异常识别和安全问题。','We study cross-domain communication in dynamic ad hoc networks, traffic measurement and prediction, anomaly identification and network security.'],source:'https://doi.org/10.11993/j.issn.2096-3920.2024-0094',label:['基于元学习与强化学习的跨域自组织网络流量测量优化方法','Traffic measurement in cross-domain ad hoc networks']}
];
const projects = [
 {repo:'MIA-Prompt',date:'2026.07',title:['模态缺失条件下的多模态遥感语义分割','Prompt learning for multimodal segmentation with missing modalities']},
 {repo:'CDLNetcode',date:'2026.04',title:['基于类别差异学习的遥感舰船细粒度分类','Fine-grained ship classification with class discrepancy learning']},
 {repo:'SGIFN',date:'2025.12',title:['分辨率不一致的多模态遥感分割数据集','Multimodal segmentation dataset with inconsistent resolutions']},
 {repo:'MPF',date:'2025.11',title:['多层伪标签融合与 SAR 图像弱监督分割','Weakly supervised SAR segmentation via pseudo-label fusion']},
 {repo:'DLLR',date:'2025.11',title:['多模态半监督遥感分割中的标签重分配','Label reassignment for semi-supervised remote sensing segmentation']}
];
