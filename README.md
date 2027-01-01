<h1 id="top" align="center">Text-Driven Fine-Grained Human Motion Generation: A Survey</h1>

## Table of Contents

- 📖 [About This Repository](#about-this-repository)
- 📝 [Citation](#citation)
- 📅 [Recent Update](#recent-update)
- 📚 [Surveyed Papers](#surveyed-papers)
- ⭐ [Star History](#star-history)

## About This Repository

This repository collects the literature covered in *Text-Driven Fine-Grained Human Motion Generation: A Survey*. It focuses on generating 3D human motion from detailed language instructions, including body-part control, temporal composition, and interactions with people, objects, and scenes.

The papers follow the updated survey taxonomy: condition specification, motion representation learning, condition–motion interaction, and datasets and evaluation metrics. These directions cover single-person motion, human–object, human–human, human–scene, and human–mix interactions. Background papers and related surveys are grouped separately. Within each category, entries are grouped by publication year to make it easier to follow the development of each research direction.

Each entry provides the paper title and publication venue, together with code and project links when available. The collection includes the manuscript’s 180 references; papers discussed in more than one category may appear in multiple sections.

↥ [Back to top](#top)

## Citation

```bibtex
@article{wang_text_driven_fine_grained_human_motion_survey,
  title   = {Text-Driven Fine-Grained Human Motion Generation: A Survey},
  author  = {Wang, Yin and Yang, Jihaoyu and He, Ziqi and Chang, Xu and Leng, Zhiying and Liang, Xiaohui and Li, Shuai}
}
```

↥ [Back to top](#top)

## Recent Update

- 2026-12-26 — Repository launched with the survey paper catalogue.

↥ [Back to top](#top)

## Surveyed Papers

- [Condition Specification](#literature-1)
- [Motion Representation Learning](#literature-2)
- [Condition–Motion Interaction](#literature-3)
- [Datasets and Evaluation Metrics](#literature-4)
- [Background and Related Surveys](#literature-5)

<a name="literature-1"></a>

### Condition Specification

<details>
<summary><strong>In Press</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Fine-grained text-driven dual-human motion generation via dynamic hierarchical interaction](https://durham-repository.worktribe.com/output/4989191/fine-grained-text-driven-dual-human-motion-generation-via-dynamic-hierarchical-interaction)** | SCIS In Press | — | — |

</details>

<details>
<summary><strong>2026</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Lamogen: Language to motion generation through llm-guided symbolic inference](https://openaccess.thecvf.com/content/CVPR2026/supplemental/Jiang_LaMoGen_Language_to_CVPR_2026_supplemental.pdf)** | CVPR 2026 | — | [Project](https://jjkislele.github.io/LaMoGen/) |
| **[Party: Partguidance for expressive text-to-motion synthesis](https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.pdf)** | CVPR 2026 | — | [Project](https://visualsciencelab-khu.github.io/ParTY_project/) |
| **[Interedit: Navigating text-guided 3d dyadic human motion editing](https://publikationen.bibliothek.kit.edu/1000197935)** | ECCV 2026 | — | — |
| **[Mmg-vl: A vision-language driven approach for multi-person motion generation](https://ojs.aaai.org/index.php/AAAI/article/download/38156/42118)** | AAAI 2026 | — | — |
| **[Coma: Compositional human motion generation with multimodal agents](https://ojs.aaai.org/index.php/AAAI/article/download/37878/41840)** | AAAI 2026 | [GitHub](https://github.com/Siwensun/CoMA) | [Project](https://gabrie-l.github.io/coma-page/) |
| **[Frankenmotion: Part-level human motion generation and composition](https://arxiv.org/abs/2601.10909)** | CVPR 2026 | [GitHub](https://github.com/Coral79/FrankenMotion-Code) | [Project](https://coral79.github.io/frankenmotion/) |
| **[Event-t2m: Event-level conditioning for complex text-tomotion synthesis](https://proceedings.iclr.cc/paper_files/paper/2026/hash/3ea322e6eb11d3852bdb40263547ae78-Abstract-Conference.html)** | ICLR 2026 | — | — |
| **[Segmo: Segmentaligned text to 3d human motion generation](https://openaccess.thecvf.com/content/WACV2026/papers/Dang_SegMo_Segment-aligned_Text_to_3D_Human_Motion_Generation_WACV_2026_paper.pdf)** | WACV 2026 | — | — |
| **[Syncmos: Scalable motion synchronisation for multi-agent scene interaction](https://www.lingxiao.one/SyncMos_Project_page/)** | CVPR 2026 | — | — |
| **[Vihoi: Human-object interaction synthesis with visual priors](https://arxiv.org/abs/2603.24383)** | CVPR 2026 | [GitHub](https://github.com/Songjin-Cai/ViHOI) | — |
| **[Giraf: Towards generalizable human interactions with articulated objects](https://arxiv.org/abs/2607.07880)** | CVPRW 2026 | — | — |
| **[HOI-PAGE: Zero-shot human-object interaction generation with part affordance guidance](https://proceedings.mlr.press/v306/li26ac.html)** | ICML 2026 | — | — |
| **[Intentmotion: Learning intent-aware human motion from language in 3d scenes](https://doi.org/10.1609/aaai.v40i3.37188)** | AAAI 2026 | [GitHub](https://github.com/zhengshi119/IntentMotion) | [Project](https://zhengshi1109.github.io/IntentMotion-Web/) |
| **[Parse, plan and move: Text-driven multi-task diffusion for human-scene interaction generation](https://www.scitepress.org/Papers/2026/144830/144830.pdf)** | GRAPP 2026 | — | — |
| **[Multimodal prior-augmented text-driven 3d human-object interaction generation](https://durham-repository.worktribe.com/output/5462160)** | SCIS 2026 | — | — |
| **[Motiongpt-2: A general-purpose motion-language model for motion generation and understanding](https://research.cuhk.edu.hk/en/publications/motiongpt-2-a-general-purpose-motion-language-model-for-motion-ge/)** | TCSVT 2026 | — | — |

</details>

<details>
<summary><strong>2025</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Openhoi: Openworld hand-object interaction synthesis with multimodal large language model](https://proceedings.nips.cc/paper_files/paper/2025/hash/f376f5dff6f6ec6364aea7a46ab49574-Abstract-Conference.html)** | NeurIPS 2025 | [GitHub](https://github.com/Zhenhao-Zhang/OpenHOI) | — |
| **[Kinmo: Kinematic-aware human motion understanding and generation](https://openaccess.thecvf.com/content/ICCV2025/papers/Zhang_KinMo_Kinematic-aware_Human_Motion_Understanding_and_Generation_ICCV_2025_paper.pdf)** | ICCV 2025 | — | [Project](https://andypinxinliu.github.io/KinMo/) |
| **[Fg-t2m++: Llms-augmented fine-grained text driven human motion generation](https://doi.org/10.1007/s11263-025-02392-9)** | IJCV 2025 | — | — |
| **[Sitcom-crafter: A plot-driven human motion generation system in 3d scenes](https://proceedings.iclr.cc/paper_files/paper/2025/file/de3d2bb604cfc43c81edd2a31b257f03-Paper-Conference.pdf)** | ICLR 2025 | [GitHub](https://github.com/WindVChen/Sitcom-Crafter) | [Project](https://windvchen.github.io/Sitcom-Crafter/) |
| **[Motionagent: A conversational framework for human motion generation with llms](https://proceedings.iclr.cc/paper_files/paper/2025/hash/77c6ccacfd9962e2307fc64680fc5ace-Abstract-Conference.html)** | ICLR 2025 | [GitHub](https://github.com/szqwu/Motion-Agent) | [Project](https://knoxzhao.github.io/Motion-Agent) |
| **[Eventdriven storytelling with multiple lifelike humans in a 3d scene](https://openaccess.thecvf.com/content/ICCV2025/papers/Lim_Event-Driven_Storytelling_with_Multiple_Lifelike_Humans_in_a_3D_Scene_ICCV_2025_paper.pdf)** | ICCV 2025 | [GitHub](https://github.com/rms0329/Event-Driven-Storytelling) | [Project](https://rms0329.github.io/Event-Driven-Storytelling/) |
| **[Maskcontrol: Spatio-temporal control for masked motion synthesis](https://openaccess.thecvf.com/content/ICCV2025/papers/Pinyoanuntapong_MaskControl_Spatio-Temporal_Control_for_Masked_Motion_Synthesis_ICCV_2025_paper.pdf)** | ICCV 2025 | [GitHub](https://github.com/exitudio/MaskControl) | — |
| **[Ghost: Grounded human motion generation with open vocabulary scene-and-text contexts](https://openaccess.thecvf.com/content/WACV2025/papers/Milacski_GHOST_Grounded_Human_Motion_Generation_with_Open_Vocabulary_Scene-and-Text_Contexts_WACV_2025_paper.pdf)** | WACV 2025 | — | — |
| **[Interactmove: Text-controlled human-object interaction generation in 3d scenes with movable objects](https://arxiv.org/abs/2509.23612)** | ACM MM 2025 | — | [Project](https://cxhcmhhh.github.io/InteractMoveProject/) |
| **[Human-object interaction from human-level instructions](https://openaccess.thecvf.com/content/ICCV2025/papers/Wu_Human-Object_Interaction_from_Human-Level_Instructions_ICCV_2025_paper.pdf)** | ICCV 2025 | — | — |
| **[Fine-grained body part control in text-driven motion synthesis with interactive intention](https://doi.org/10.1109/ICME59968.2025.11209885)** | ICME 2025 | — | — |
| **[A unified framework for motion reasoning and generation in human interaction](https://openaccess.thecvf.com/content/ICCV2025/papers/Park_A_Unified_Framework_for_Motion_Reasoning_and_Generation_in_Human_ICCV_2025_paper.pdf)** | ICCV 2025 | — | [Project](https://molam-motion-language.github.io/) |
| **[Collage: Collaborative humanagent interaction generation using hierarchical latent diffusion and language models](https://ieeexplore.ieee.org/abstract/document/11128777/)** | ICRA 2025 | — | — |
| **[Sims: Simulating human-scene interactions with real world script planning](https://arxiv.org/abs/2411.19921)** | ICCV 2025 | — | — |

</details>

<details>
<summary><strong>2024</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Lgtm: Local-to-global text-driven human motion diffusion model](https://www.siggraph.org/wp-content/uploads/2024/09/Conference-Papers.html)** | SIGGRAPH 2024 | — | — |
| **[in2in: Leveraging individual information to generate human interactions](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Ruiz-Ponce_in2IN_Leveraging_Individual_Information_to_Generate_Human_INteractions_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://pabloruizponce.github.io/in2IN/) |
| **[Seamless human motion composition with blended positional encodings](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Barquero_Seamless_Human_Motion_CVPR_2024_supplemental.pdf)** | CVPR 2024 | — | — |
| **[Avatargpt: All-in-one framework for motion understanding, planning, generation and beyond](https://openaccess.thecvf.com/content/CVPR2024/papers/Zhou_AvatarGPT_All-in-One_Framework_for_Motion_Understanding_Planning_Generation_and_Beyond_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/zixiangzhou916/AvatarGPT) | — |
| **[Multi-track timeline control for text-driven 3d human motion generation](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Petrovich_Multi-Track_Timeline_Control_for_Text-Driven_3D_Human_Motion_Generation_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://xbpeng.github.io/projects/STMC/index.html) |
| **[Motionchain: Conversational motion controllers via multimodal prompts](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/03701.pdf)** | ECCV 2024 | — | — |
| **[F-hoi: Toward finegrained semantic-aligned 3d human-object interactions](https://arxiv.org/abs/2407.12435)** | ECCV 2024 | — | [Project](https://f-hoi.github.io/) |
| **[Interdreamer: Zeroshot text to 3d dynamic human-object interaction](https://proceedings.neurips.cc/paper_files/paper/2024/file/5eca2e4fe7858cbbfef4e08573cfcb25-Paper-Conference.pdf)** | NeurIPS 2024 | — | [Project](https://sirui-xu.github.io/InterDreamer/) |
| **[Human motion diffusion as a generative prior](https://openreview.net/pdf/713790c2a80588d36bcaaefffcf9b8f9c4117583.pdf)** | ICLR 2024 | [GitHub](https://github.com/priorMDM/priorMDM) | [Project](https://priormdm.github.io/priorMDM-page/) |
| **[Omnicontrol: Control any joint at any time for human motion generation](https://proceedings.iclr.cc/paper_files/paper/2024/hash/7827290f07f63485b849b66cfa3e5dd0-Abstract-Conference.html)** | ICLR 2024 | [GitHub](https://github.com/neu-3dvi/OmniControl) | — |
| **[Text2hoi: Text-guided 3d motion generation for hand-object interaction](https://openaccess.thecvf.com/content/CVPR2024/papers/Cha_Text2HOI_Text-guided_3D_Motion_Generation_for_Hand-Object_Interaction_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/JunukCha/Text2HOI) | [Project](https://junukcha.github.io/project/text2hoi/) |
| **[Intercontrol: Zero-shot human interaction generation by controlling every joint](https://proceedings.neurips.cc/paper_files/paper/2024/hash/be41269a9fe258f1ecba663b0b402322-Abstract-Conference.html)** | NeurIPS 2024 | [GitHub](https://github.com/zhenzhiwang/intercontrol) | — |
| **[Generating human motion in 3d scenes from text descriptions](https://openaccess.thecvf.com/content/CVPR2024/papers/Cen_Generating_Human_Motion_in_3D_Scenes_from_Text_Descriptions_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/zju3dv/text_scene_motion) | — |
| **[Move as you say, interact as you can: Language-guided human motion generation with scene affordance](https://openaccess.thecvf.com/content/CVPR2024/papers/Wang_Move_as_You_Say_Interact_as_You_Can_Language-guided_Human_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/afford-motion/afford-motion) | [Project](https://afford-motion.github.io/) |
| **[Unified human-scene interaction via prompted chain-ofcontacts](https://proceedings.iclr.cc/paper_files/paper/2024/hash/6a6ecedac816a24f92ad1f444b1edcb0-Abstract-Conference.html)** | ICLR 2024 | — | — |
| **[Controllable human-object interaction synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/05720.pdf)** | ECCV 2024 | — | — |
| **[Motiondiffuse: Text-driven human motion generation with diffusion model](https://ieeexplore.ieee.org/document/10416192/)** | TPAMI 2024 | [GitHub](https://github.com/MotrixLab/MotionDiffuse) | [Project](https://mingyuan-zhang.github.io/projects/MotionDiffuse.html) |

</details>

<details>
<summary><strong>2023</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Fg-t2m: Finegrained text-driven human motion generation via diffusion model](https://openaccess.thecvf.com/content/ICCV2023/papers/Wang_Fg-T2M_Fine-Grained_Text-Driven_Human_Motion_Generation_via_Diffusion_Model_ICCV_2023_paper.pdf)** | ICCV 2023 | — | — |
| **[Act as you wish: Fine-grained control of motion diffusion model with hierarchical semantic graphs](https://proceedings.neurips.cc/paper_files/paper/2023/hash/31fc85f7461ce71eadf27fb7281973bd-Abstract.html)** | NeurIPS 2023 | [GitHub](https://github.com/jpthu17/GraphMotion) | — |
| **[Role-aware interaction generation from textual description](https://openaccess.thecvf.com/content/ICCV2023/papers/Tanaka_Role-Aware_Interaction_Generation_from_Textual_Description_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/line/Human-Interaction-Generation) | — |
| **[Finemogen: Fine-grained spatio-temporal motion generation and editing](https://proceedings.neurips.cc/paper_files/paper/2023/file/2d52879ef2ba487445ca2e143b104c3b-Paper-Conference.pdf)** | NeurIPS 2023 | [GitHub](https://github.com/MotrixLab/FineMoGen) | [Project](https://mingyuan-zhang.github.io/projects/FineMoGen.html) |
| **[Guided motion diffusion for controllable human motion synthesis](https://xplorestaging.ieee.org/document/10378052/)** | ICCV 2023 | — | — |

</details>

<details>
<summary><strong>2022</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Teach: Temporal action composition for 3d humans](https://teach.is.tue.mpg.de/)** | 3DV 2022 | — | — |
| **[Humanise: Language-conditioned human motion generation in 3d scenes](https://proceedings.neurips.cc/paper_files/paper/2022/file/6030db5195150ac86d942186f4abdad8-Paper-Conference.pdf)** | NeurIPS 2022 | [GitHub](https://github.com/Silverster98/HUMANISE) | — |

</details>

[Back to top](#top)

<a name="literature-2"></a>

### Motion Representation Learning

<details>
<summary><strong>2026</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Party: Partguidance for expressive text-to-motion synthesis](https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.pdf)** | CVPR 2026 | — | [Project](https://visualsciencelab-khu.github.io/ParTY_project/) |
| **[Motionhiflow: Text-to-motion via hierarchical flow matching](https://openaccess.thecvf.com/content/CVPR2026/papers/Li_MotionHiFlow_Text-to-Motion_via_Hierarchical_Flow_Matching_CVPR_2026_paper.pdf)** | CVPR 2026 | [GitHub](https://github.com/ai-lh/MotionHiFlow) | — |
| **[Next-scale autoregressive models for text-to-motion generation](https://openaccess.thecvf.com/content/CVPR2026/papers/Zheng_Next-Scale_Autoregressive_Models_for_Text-to-Motion_Generation_CVPR_2026_paper.pdf)** | CVPR 2026 | — | [Project](https://zhiwei-zzz.github.io/MoScale/) |
| **[Scalemogen: Autoregressive next-scale prediction for human motion generation](https://inwoohwang.me/ScaleMoGen/)** | ECCV 2026 | — | [Project](https://inwoohwang.me/ScaleMoGen/) |
| **[Disentangled hierarchical VAE for 3d human-human interaction generation](https://proceedings.iclr.cc/paper_files/paper/2026/hash/ffd4f5a2ea6b93e9bf5af9264d568cf2-Abstract-Conference.html)** | ICLR 2026 | [GitHub](https://github.com/ZenGengChin/dhvae-official) | — |
| **[Generating distance-aware human-to-human interaction motions from text guidance](https://pubmed.ncbi.nlm.nih.gov/41525574/)** | TVCG 2026 | [GitHub](https://github.com/Jiaqi-zhang/InterDist) | — |
| **[Unimo: Unifying human and animal motion generation](https://sa2026.conference-schedule.org/presentation/?id=pos_231&sess=sess170)** | SIGGRAPH Asia Posters 2026 | — | — |
| **[Coshmdm: Contact and shape-aware latent motion diffusion model for human interaction generation](https://pubmed.ncbi.nlm.nih.gov/41855059/)** | TVCG 2026 | [GitHub](https://github.com/AliManjotho/coshmdm-code) | — |
| **[Motiongpt-2: A general-purpose motion-language model for motion generation and understanding](https://research.cuhk.edu.hk/en/publications/motiongpt-2-a-general-purpose-motion-language-model-for-motion-ge/)** | TCSVT 2026 | — | — |

</details>

<details>
<summary><strong>2025</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Chainhoi: Joint-based kinematic chain modeling for human-object interaction generation](https://openaccess.thecvf.com/content/CVPR2025/papers/Zeng_ChainHOI_Joint-based_Kinematic_Chain_Modeling_for_Human-Object_Interaction_Generation_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/qinghuannn/ChainHOI) | — |
| **[Hoigpt: Learning long-sequence hand-object interaction with language models](https://openaccess.thecvf.com/content/CVPR2025/papers/Huang_HOIGPT_Learning_Long-Sequence_Hand-Object_Interaction_with_Language_Models_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/Mingzhen-Huang/HOIGPT) | — |
| **[Motionstreamer: Streaming motion generation via diffusion-based autoregressive model in causal latent space](https://openaccess.thecvf.com/content/ICCV2025/papers/Xiao_MotionStreamer_Streaming_Motion_Generation_via_Diffusion-based_Autoregressive_Model_in_Causal_ICCV_2025_paper.pdf)** | ICCV 2025 | — | — |
| **[Intermask: 3d human interaction generation via collaborative masked modeling](https://proceedings.iclr.cc/paper_files/paper/2025/hash/710c4b0b85c1896c4dc6d84154fd9fd3-Abstract-Conference.html)** | ICLR 2025 | — | — |
| **[Rethinking diffusion for text-driven human motion generation: Redundant representations, evaluation, and masked autoregression](https://openaccess.thecvf.com/content/CVPR2025/papers/Meng_Rethinking_Diffusion_for_Text-Driven_Human_Motion_Generation_Redundant_Representations_Evaluation_CVPR_2025_paper.pdf)** | CVPR 2025 | — | — |
| **[Guiding human-object interactions with rich geometry and relations](https://openaccess.thecvf.com/content/CVPR2025/papers/Xue_Guiding_Human-Object_Interactions_with_Rich_Geometry_and_Relations_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/MPI-Lab/rog_release) | [Project](https://lalalfhdh.github.io/rog_page/) |
| **[Collage: Collaborative humanagent interaction generation using hierarchical latent diffusion and language models](https://ieeexplore.ieee.org/abstract/document/11128777/)** | ICRA 2025 | — | — |
| **[Motioncraft: Crafting whole-body motion with plug-and-play multimodal controls](https://github.com/cure-lab/MotionCraft)** | AAAI 2025 | — | — |

</details>

<details>
<summary><strong>2024</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Momask: Generative masked modeling of 3d human motions](https://openaccess.thecvf.com/content/CVPR2024/papers/Guo_MoMask_Generative_Masked_Modeling_of_3D_Human_Motions_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/EricGuo5513/momask-codes) | [Project](https://ericguo5513.github.io/momask/) |
| **[Lgtm: Local-to-global text-driven human motion diffusion model](https://www.siggraph.org/wp-content/uploads/2024/09/Conference-Papers.html)** | SIGGRAPH 2024 | — | — |
| **[in2in: Leveraging individual information to generate human interactions](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Ruiz-Ponce_in2IN_Leveraging_Individual_Information_to_Generate_Human_INteractions_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://pabloruizponce.github.io/in2IN/) |
| **[Parco: Part-coordinating text-to-motion synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/07265.pdf)** | ECCV 2024 | [GitHub](https://github.com/qrzou/ParCo) | — |
| **[Mogents: Motion generation based on spatial-temporal joint modeling](https://proceedings.neurips.cc/paper_files/paper/2024/file/ebf8764ecf0688cdd9fe1e5a9c525d0d-Paper-Conference.pdf)** | NeurIPS 2024 | — | — |
| **[Controllable human-object interaction synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/05720.pdf)** | ECCV 2024 | — | — |
| **[Humantomato: text-aligned whole-body motion generation](https://proceedings.mlr.press/v235/lu24b.html)** | ICML 2024 | [GitHub](https://github.com/IDEA-Research/HumanTOMATO) | — |

</details>

<details>
<summary><strong>2023</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Generating human motion from textual descriptions with discrete representations](https://openaccess.thecvf.com/content/CVPR2023/papers/Zhang_Generating_Human_Motion_From_Textual_Descriptions_With_Discrete_Representations_CVPR_2023_paper.pdf)** | CVPR 2023 | [GitHub](https://github.com/Mael-zys/T2M-GPT) | [Project](https://mael-zys.github.io/T2M-GPT/) |
| **[Executing your commands via motion diffusion in latent space](https://openaccess.thecvf.com/content/CVPR2023/papers/Chen_Executing_Your_Commands_via_Motion_Diffusion_in_Latent_Space_CVPR_2023_paper.pdf)** | CVPR 2023 | — | — |

</details>

<details>
<summary><strong>2022</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Tm2t: Stochastic and tokenized modeling for the reciprocal generation of 3d human motions and texts](https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136950575.pdf)** | ECCV 2022 | [GitHub](https://github.com/EricGuo5513/TM2T) | [Project](https://ericguo5513.github.io/TM2T/) |
| **[Generating diverse and natural 3d human motions from text](https://openaccess.thecvf.com/content/CVPR2022/papers/Guo_Generating_Diverse_and_Natural_3D_Human_Motions_From_Text_CVPR_2022_paper.pdf)** | CVPR 2022 | [GitHub](https://github.com/EricGuo5513/text-to-motion) | [Project](https://ericguo5513.github.io/text-to-motion/) |

</details>

[Back to top](#top)

<a name="literature-3"></a>

### Condition–Motion Interaction

<details>
<summary><strong>In Press</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Fine-grained text-driven dual-human motion generation via dynamic hierarchical interaction](https://durham-repository.worktribe.com/output/4989191/fine-grained-text-driven-dual-human-motion-generation-via-dynamic-hierarchical-interaction)** | SCIS In Press | — | — |

</details>

<details>
<summary><strong>2026</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Party: Partguidance for expressive text-to-motion synthesis](https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.pdf)** | CVPR 2026 | — | [Project](https://visualsciencelab-khu.github.io/ParTY_project/) |
| **[Interedit: Navigating text-guided 3d dyadic human motion editing](https://publikationen.bibliothek.kit.edu/1000197935)** | ECCV 2026 | — | — |
| **[Event-t2m: Event-level conditioning for complex text-tomotion synthesis](https://proceedings.iclr.cc/paper_files/paper/2026/hash/3ea322e6eb11d3852bdb40263547ae78-Abstract-Conference.html)** | ICLR 2026 | — | — |
| **[Syncmos: Scalable motion synchronisation for multi-agent scene interaction](https://www.lingxiao.one/SyncMos_Project_page/)** | CVPR 2026 | — | — |
| **[HOI-PAGE: Zero-shot human-object interaction generation with part affordance guidance](https://proceedings.mlr.press/v306/li26ac.html)** | ICML 2026 | — | — |
| **[Intentmotion: Learning intent-aware human motion from language in 3d scenes](https://doi.org/10.1609/aaai.v40i3.37188)** | AAAI 2026 | [GitHub](https://github.com/zhengshi119/IntentMotion) | [Project](https://zhengshi1109.github.io/IntentMotion-Web/) |
| **[Generating distance-aware human-to-human interaction motions from text guidance](https://pubmed.ncbi.nlm.nih.gov/41525574/)** | TVCG 2026 | [GitHub](https://github.com/Jiaqi-zhang/InterDist) | — |
| **[Coshmdm: Contact and shape-aware latent motion diffusion model for human interaction generation](https://pubmed.ncbi.nlm.nih.gov/41855059/)** | TVCG 2026 | [GitHub](https://github.com/AliManjotho/coshmdm-code) | — |
| **[Molingo: Motion-language alignment for text-to-human motion generation](https://openaccess.thecvf.com/content/CVPR2026/supplemental/He_MoLingo_Motion-Language_Alignment_CVPR_2026_supplemental.pdf)** | CVPR 2026 | [GitHub](https://github.com/hynann/MoLingo) | [Project](https://hynann.github.io/molingo/MoLingo.html) |
| **[Remogen: Realtime human interaction-to-reaction generation via modular learning from diverse data](https://openaccess.thecvf.com/content/CVPR2026/papers/Ye_ReMoGen_Real-time_Human_Interaction-to-Reaction_Generation_via_Modular_Learning_from_Diverse_CVPR_2026_paper.pdf)** | CVPR 2026 | [GitHub](https://github.com/4DVLab/ReMoGen) | [Project](https://4dvlab.github.io/project_page/remogen/) |
| **[Intercmdm: Block-causal diffusion for autoregressive human interaction generation](https://research.lycorp.co.jp/jp/news/380)** | ECCV 2026 | — | — |
| **[Scemos: Scene-aware 3d human motion synthesis by planning with geometry-grounded tokens](https://arxiv.org/abs/2602.20476)** | CVPR 2026 | [GitHub](https://github.com/anindita127/SceMoS) | — |
| **[Hsi-gpt2: A dualgranularity large motion reasoning model with diffusion refinement for human-scene interaction](https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HSI-GPT2_A_Dual-Granularity_Large_Motion_Reasoning_Model_with_Diffusion_Refinement_CVPR_2026_paper.pdf)** | CVPR 2026 | — | — |
| **[Dynamic worlds, dynamic humans: generating virtual human-scene interaction motion in dynamic scenes](https://durham-repository.worktribe.com/output/5095169/dynamic-worlds-dynamic-humans-generating-virtual-human-scene-interaction-motion-in-dynamic-scenes)** | TVCG 2026 | — | — |
| **[Hosig: Fullbody human-object-scene interaction generation with hierarchical scene perception](https://ojs.aaai.org/index.php/AAAI/article/download/38177/42139)** | AAAI 2026 | [GitHub](https://github.com/yw0208/HOSIG) | [Project](https://yw0208.github.io/hosig/) |
| **[Infbagel: Human-object-scene interaction generation with dynamic perception and iterative refinement](https://openreview.net/pdf?id=TeyHNq4WlI)** | ICLR 2026 | — | [Project](https://yudezou.github.io/InfBaGel-page/) |
| **[Mami-HOI: Harmonizing global kinematics and local geometry for human-object interaction generation](https://proceedings.mlr.press/v306/wang26id.html)** | ICML 2026 | — | — |
| **[Anymo: Scaling any-modality conditional motion generation with masked modeling](https://github.com/interestingzhuo/AnyMo)** | NeurIPS 2026 | — | — |
| **[Open the motion door: Atomic motion decomposition and recomposition for open-vocabulary motion generation](https://openaccess.thecvf.com/content/CVPR2026/html/Fan_Open_the_Motion_Door_Atomic_Motion_Decomposition_and_Recomposition_for_Open-Vocabulary_Motion_Generation_CVPR_2026_paper.html)** | CVPR 2026 | [GitHub](https://github.com/VankouF/open-the-motion-door) | — |
| **[Arms: Anchor–relational motion streaming for seamless solo-social motion transitions](https://research.lycorp.co.jp/jp/news/380)** | ECCV 2026 | — | — |
| **[Intermamba: Efficient human-human interaction generation with adaptive spatiotemporal mamba](https://pubmed.ncbi.nlm.nih.gov/41269833/)** | TVCG 2026 | — | — |
| **[Interact2ar: Full-body human-human interaction generation via autoregressive diffusion models](https://arxiv.org/abs/2512.19692)** | CVPR 2026 | — | — |
| **[Realign: text-to-motion generation via step-aware reward-guided alignment](https://ink.library.smu.edu.sg/sis_research/11178/)** | AAAI 2026 | [GitHub](https://github.com/wengwanjiang/ReAlign) | — |
| **[Irg-motionllm: Interleaving motion generation, assessment and refinement for text-to-motion generation](https://arxiv.org/abs/2512.10730)** | ECCV 2026 | [GitHub](https://github.com/HumanMLLM/IRG-MotionLLM) | — |
| **[Hoidini: Humanobject interaction through diffusion noise optimization](https://arxiv.org/abs/2506.15625)** | CVPRW 2026 | [GitHub](https://github.com/hoidini/HOIDiNi) | [Project](https://hoidini.github.io/) |
| **[Intermoe: Individual-specific 3d human interaction generation via dynamic temporal-selective moe](https://ojs.aaai.org/index.php/AAAI/article/download/37196/41158)** | AAAI 2026 | [GitHub](https://github.com/Lighten001/InterMoE) | — |
| **[Fantasyhsi: Video-generation-centric 4d human synthesis in any scene through a graph-based multi-agent framework](https://ojs.aaai.org/index.php/AAAI/article/download/37758/41720)** | AAAI 2026 | — | [Project](https://fantasy-amap.github.io/fantasy-hsi/) |
| **[Zerohsi: Zero-shot 4d human-scene interaction by video generation](https://awfuact.github.io/zerohsi/)** | 3DV 2026 | — | — |

</details>

<details>
<summary><strong>2025</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Hoi-dyn: Learning interaction dynamics for human-object motion diffusion](https://proceedings.neurips.cc/paper_files/paper/2025/hash/82cddd1547dd8e3915d1a220f209e714-Abstract-Conference.html)** | NeurIPS 2025 | — | [Project](https://wulin97.github.io/hoi-dyn/) |
| **[Sitcom-crafter: A plot-driven human motion generation system in 3d scenes](https://proceedings.iclr.cc/paper_files/paper/2025/file/de3d2bb604cfc43c81edd2a31b257f03-Paper-Conference.pdf)** | ICLR 2025 | [GitHub](https://github.com/WindVChen/Sitcom-Crafter) | [Project](https://windvchen.github.io/Sitcom-Crafter/) |
| **[Eventdriven storytelling with multiple lifelike humans in a 3d scene](https://openaccess.thecvf.com/content/ICCV2025/papers/Lim_Event-Driven_Storytelling_with_Multiple_Lifelike_Humans_in_a_3D_Scene_ICCV_2025_paper.pdf)** | ICCV 2025 | [GitHub](https://github.com/rms0329/Event-Driven-Storytelling) | [Project](https://rms0329.github.io/Event-Driven-Storytelling/) |
| **[Maskcontrol: Spatio-temporal control for masked motion synthesis](https://openaccess.thecvf.com/content/ICCV2025/papers/Pinyoanuntapong_MaskControl_Spatio-Temporal_Control_for_Masked_Motion_Synthesis_ICCV_2025_paper.pdf)** | ICCV 2025 | [GitHub](https://github.com/exitudio/MaskControl) | — |
| **[Interactmove: Text-controlled human-object interaction generation in 3d scenes with movable objects](https://arxiv.org/abs/2509.23612)** | ACM MM 2025 | — | [Project](https://cxhcmhhh.github.io/InteractMoveProject/) |
| **[Chainhoi: Joint-based kinematic chain modeling for human-object interaction generation](https://openaccess.thecvf.com/content/CVPR2025/papers/Zeng_ChainHOI_Joint-based_Kinematic_Chain_Modeling_for_Human-Object_Interaction_Generation_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/qinghuannn/ChainHOI) | — |
| **[Hoigpt: Learning long-sequence hand-object interaction with language models](https://openaccess.thecvf.com/content/CVPR2025/papers/Huang_HOIGPT_Learning_Long-Sequence_Hand-Object_Interaction_with_Language_Models_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/Mingzhen-Huang/HOIGPT) | — |
| **[Intermask: 3d human interaction generation via collaborative masked modeling](https://proceedings.iclr.cc/paper_files/paper/2025/hash/710c4b0b85c1896c4dc6d84154fd9fd3-Abstract-Conference.html)** | ICLR 2025 | — | — |
| **[Auto-regressive diffusion for generating 3d human-object interactions](https://ojs.aaai.org/index.php/AAAI/article/download/32322/34477)** | AAAI 2025 | — | — |
| **[Hsi-gpt: A general-purpose large scene-motion-language model for human scene interaction](https://openaccess.thecvf.com/content/CVPR2025/papers/Wang_HSI-GPT_A_General-Purpose_Large_Scene-Motion-Language_Model_for_Human_Scene_Interaction_CVPR_2025_paper.pdf)** | CVPR 2025 | — | — |
| **[Energymogen: Compositional human motion generation with energy-based diffusion model in latent space](https://openaccess.thecvf.com/content/CVPR2025/papers/Zhang_EnergyMoGen_Compositional_Human_Motion_Generation_with_Energy-Based_Diffusion_Model_in_CVPR_2025_paper.pdf)** | CVPR 2025 | — | [Project](https://jiro-zhang.github.io/EnergyMoGen/) |
| **[Hoi-diff: Text-driven synthesis of 3d human-object interactions using diffusion models](https://openaccess.thecvf.com/content/CVPR2025W/HuMoGen/papers/Peng_HOI-Diff_Text-Driven_Synthesis_of_3D_Human-Object_Interactions_using_Diffusion_Models_CVPRW_2025_paper.pdf)** | CVPRW 2025 | [GitHub](https://github.com/neu-3dvi/HOI-Diff) | — |
| **[Pino: Personinteraction noise optimization for long-duration and customizable motion generation of arbitrary-sized groups](https://openaccess.thecvf.com/content/ICCV2025/papers/Ota_PINO_Person-Interaction_Noise_Optimization_for_Long-Duration_and_Customizable_Motion_Generation_ICCV_2025_paper.pdf)** | ICCV 2025 | [GitHub](https://github.com/sinc865/PINO) | [Project](https://sinc865.github.io/pino/) |
| **[Multi-person interaction generation from two-person motion priors](https://arxiv.org/abs/2505.17860)** | SIGGRAPH 2025 | [GitHub](https://github.com/wenningxu/multi-person-interaction) | — |
| **[Uniinter: unifying 3d human motion synthesis across diverse interaction contexts](https://arxiv.org/abs/2511.13032)** | SIGGRAPH Asia 2025 | — | — |
| **[Dartcontrol: A diffusion-based autoregressive motion model for real-time text-driven motion control](https://proceedings.iclr.cc/paper_files/paper/2025/file/3b057de5a2e38bd8fa10201866c20dbf-Paper-Conference.pdf)** | ICLR 2025 | — | — |
| **[Tstmotion: Training-free scene-aware text-to-motion generation](https://arxiv.org/abs/2505.01182)** | ICME 2025 | — | [Project](https://tstmotion.github.io/) |
| **[Efficient explicit joint-level interaction modeling with mamba for text-guided hoi generation](https://arxiv.org/abs/2503.23121)** | ICME 2025 | [GitHub](https://github.com/Huanggh531/EJIM) | — |
| **[Most: Motion diffusion model for rare text via temporal clip banzhaf interaction](https://pubmed.ncbi.nlm.nih.gov/40644091/)** | TVCG 2025 | — | — |
| **[Timotion: Temporal and interactive framework for efficient human-human motion generation](https://openaccess.thecvf.com/content/CVPR2025/papers/Wang_TIMotion_Temporal_and_Interactive_Framework_for_Efficient_Human-Human_Motion_Generation_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/AIGC-Explorer/TIMotion) | [Project](https://aigc-explorer.github.io/TIMotion-page/) |
| **[Semgeomo: Dynamic contextual human motion generation with semantic and geometric guidance](https://openaccess.thecvf.com/content/CVPR2025/papers/Cong_SemGeoMo_Dynamic_Contextual_Human_Motion_Generation_with_Semantic_and_Geometric_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/4DVLab/SemGeoMo) | [Project](https://4dvlab.github.io/project_page/semgeomo/) |
| **[Collage: Collaborative humanagent interaction generation using hierarchical latent diffusion and language models](https://ieeexplore.ieee.org/abstract/document/11128777/)** | ICRA 2025 | — | — |
| **[Motioncraft: Crafting whole-body motion with plug-and-play multimodal controls](https://github.com/cure-lab/MotionCraft)** | AAAI 2025 | — | — |

</details>

<details>
<summary><strong>2024</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Lgtm: Local-to-global text-driven human motion diffusion model](https://www.siggraph.org/wp-content/uploads/2024/09/Conference-Papers.html)** | SIGGRAPH 2024 | — | — |
| **[in2in: Leveraging individual information to generate human interactions](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Ruiz-Ponce_in2IN_Leveraging_Individual_Information_to_Generate_Human_INteractions_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://pabloruizponce.github.io/in2IN/) |
| **[Seamless human motion composition with blended positional encodings](https://openaccess.thecvf.com/content/CVPR2024/supplemental/Barquero_Seamless_Human_Motion_CVPR_2024_supplemental.pdf)** | CVPR 2024 | — | — |
| **[Multi-track timeline control for text-driven 3d human motion generation](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Petrovich_Multi-Track_Timeline_Control_for_Text-Driven_3D_Human_Motion_Generation_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://xbpeng.github.io/projects/STMC/index.html) |
| **[Interdreamer: Zeroshot text to 3d dynamic human-object interaction](https://proceedings.neurips.cc/paper_files/paper/2024/file/5eca2e4fe7858cbbfef4e08573cfcb25-Paper-Conference.pdf)** | NeurIPS 2024 | — | [Project](https://sirui-xu.github.io/InterDreamer/) |
| **[Human motion diffusion as a generative prior](https://openreview.net/pdf/713790c2a80588d36bcaaefffcf9b8f9c4117583.pdf)** | ICLR 2024 | [GitHub](https://github.com/priorMDM/priorMDM) | [Project](https://priormdm.github.io/priorMDM-page/) |
| **[Omnicontrol: Control any joint at any time for human motion generation](https://proceedings.iclr.cc/paper_files/paper/2024/hash/7827290f07f63485b849b66cfa3e5dd0-Abstract-Conference.html)** | ICLR 2024 | [GitHub](https://github.com/neu-3dvi/OmniControl) | — |
| **[Text2hoi: Text-guided 3d motion generation for hand-object interaction](https://openaccess.thecvf.com/content/CVPR2024/papers/Cha_Text2HOI_Text-guided_3D_Motion_Generation_for_Hand-Object_Interaction_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/JunukCha/Text2HOI) | [Project](https://junukcha.github.io/project/text2hoi/) |
| **[Intercontrol: Zero-shot human interaction generation by controlling every joint](https://proceedings.neurips.cc/paper_files/paper/2024/hash/be41269a9fe258f1ecba663b0b402322-Abstract-Conference.html)** | NeurIPS 2024 | [GitHub](https://github.com/zhenzhiwang/intercontrol) | — |
| **[Generating human motion in 3d scenes from text descriptions](https://openaccess.thecvf.com/content/CVPR2024/papers/Cen_Generating_Human_Motion_in_3D_Scenes_from_Text_Descriptions_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/zju3dv/text_scene_motion) | — |
| **[Move as you say, interact as you can: Language-guided human motion generation with scene affordance](https://openaccess.thecvf.com/content/CVPR2024/papers/Wang_Move_as_You_Say_Interact_as_You_Can_Language-guided_Human_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/afford-motion/afford-motion) | [Project](https://afford-motion.github.io/) |
| **[Parco: Part-coordinating text-to-motion synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/07265.pdf)** | ECCV 2024 | [GitHub](https://github.com/qrzou/ParCo) | — |
| **[Omg: Towards open-vocabulary motion generation via mixture of controllers](https://openaccess.thecvf.com/content/CVPR2024/papers/Liang_OMG_Towards_Open-vocabulary_Motion_Generation_via_Mixture_of_Controllers_CVPR_2024_paper.pdf)** | CVPR 2024 | — | [Project](https://tr3e.github.io/omg-page/) |
| **[Generating human interaction motions in scenes with text control](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/00549.pdf)** | ECCV 2024 | — | [Project](https://www.ecva.net/papers/eccv_2024/papers_ECCV/html/549_ECCV_2024_paper.php) |
| **[Hoianimator: Generating text-prompt human-object animations using novel perceptive diffusion models](https://openaccess.thecvf.com/content/CVPR2024/papers/Song_HOIAnimator_Generating_Text-prompt_Human-object_Animations_using_Novel_Perceptive_Diffusion_Models_CVPR_2024_paper.pdf)** | CVPR 2024 | — | [Project](https://zxylinkstart.github.io/HOIAnimator-Web/) |
| **[Freemotion: A unified framework for numberfree text-to-motion synthesis](https://doi.org/10.1007/978-3-031-73242-3_6)** | ECCV 2024 | — | [Project](https://vankouf.github.io/FreeMotion/) |
| **[Autonomous character-scene interaction synthesis from text instruction](https://asia.siggraph.org/2024/presentation/?id=papers_382&sess=sess114)** | SIGGRAPH Asia 2024 | [GitHub](https://github.com/hygenie1228/LINGO) | — |
| **[Cg-hoi: Contact-guided 3d human-object interaction generation](https://openaccess.thecvf.com/content/CVPR2024/papers/Diller_CG-HOI_Contact-Guided_3D_Human-Object_Interaction_Generation_CVPR_2024_paper.pdf)** | CVPR 2024 | — | — |
| **[Towards open domain text-driven synthesis of multi-person motions](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/08171.pdf)** | ECCV 2024 | [GitHub](https://github.com/Shanmy/Multi-Motion) | — |
| **[Controllable human-object interaction synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/05720.pdf)** | ECCV 2024 | — | — |
| **[Intergen: Diffusionbased multi-human motion generation under complex interactions](https://tr3e.github.io/intergen-page/)** | IJCV 2024 | [GitHub](https://github.com/tr3e/intergen) | — |
| **[Towards detailed text-to-motion synthesis via basic-to-advanced hierarchical diffusion model](https://ojs.aaai.org/index.php/AAAI/article/download/28443/28863)** | AAAI 2024 | — | — |
| **[Motiondiffuse: Text-driven human motion generation with diffusion model](https://ieeexplore.ieee.org/document/10416192/)** | TPAMI 2024 | [GitHub](https://github.com/MotrixLab/MotionDiffuse) | [Project](https://mingyuan-zhang.github.io/projects/MotionDiffuse.html) |

</details>

<details>
<summary><strong>2023</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Motiongpt: Human motion as a foreign language](https://proceedings.neurips.cc/paper_files/paper/2023/file/3fbf0c1ea0716c03dea93bb6be78dd6f-Paper-Conference.pdf)** | NeurIPS 2023 | [GitHub](https://github.com/OpenMotionLab/MotionGPT) | [Project](https://motion-gpt.github.io/) |
| **[Fg-t2m: Finegrained text-driven human motion generation via diffusion model](https://openaccess.thecvf.com/content/ICCV2023/papers/Wang_Fg-T2M_Fine-Grained_Text-Driven_Human_Motion_Generation_via_Diffusion_Model_ICCV_2023_paper.pdf)** | ICCV 2023 | — | — |
| **[Role-aware interaction generation from textual description](https://openaccess.thecvf.com/content/ICCV2023/papers/Tanaka_Role-Aware_Interaction_Generation_from_Textual_Description_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/line/Human-Interaction-Generation) | — |
| **[Finemogen: Fine-grained spatio-temporal motion generation and editing](https://proceedings.neurips.cc/paper_files/paper/2023/file/2d52879ef2ba487445ca2e143b104c3b-Paper-Conference.pdf)** | NeurIPS 2023 | [GitHub](https://github.com/MotrixLab/FineMoGen) | [Project](https://mingyuan-zhang.github.io/projects/FineMoGen.html) |
| **[Guided motion diffusion for controllable human motion synthesis](https://xplorestaging.ieee.org/document/10378052/)** | ICCV 2023 | — | — |
| **[Attt2m: Text-driven human motion generation with multi-perspective attention mechanism](https://openaccess.thecvf.com/content/ICCV2023/papers/Zhong_AttT2M_Text-Driven_Human_Motion_Generation_with_Multi-Perspective_Attention_Mechanism_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/ZcyMonkey/AttT2M) | — |
| **[Remodiffuse: Retrieval-augmented motion diffusion model](https://openaccess.thecvf.com/content/ICCV2023/papers/Zhang_ReMoDiffuse_Retrieval-Augmented_Motion_Diffusion_Model_ICCV_2023_paper.pdf)** | ICCV 2023 | — | — |
| **[Sinc: Spatial composition of 3d human motions for simultaneous action generation](https://openaccess.thecvf.com/content/ICCV2023/papers/Athanasiou_SINC_Spatial_Composition_of_3D_Human_Motions_for_Simultaneous_Action_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/atnikos/sinc) | [Project](https://sinc.is.tue.mpg.de/) |
| **[Diffcollage: Parallel generation of large content with diffusion models](https://openaccess.thecvf.com/content/CVPR2023/papers/Zhang_DiffCollage_Parallel_Generation_of_Large_Content_With_Diffusion_Models_CVPR_2023_paper.pdf)** | CVPR 2023 | — | — |

</details>

<details>
<summary><strong>2022</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Teach: Temporal action composition for 3d humans](https://teach.is.tue.mpg.de/)** | 3DV 2022 | — | — |

</details>

[Back to top](#top)

<a name="literature-4"></a>

### Datasets and Evaluation Metrics

<details>
<summary><strong>2027</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Cosmi: Compositional synthesis of multi-object interactions](https://arxiv.org/abs/2610.03252)** | ICLR 2027 (Accepted) | [GitHub](https://github.com/ptrvilya/cosmi) | [Project](https://ptrvilya.github.io/cosmi/) |
| **[Sceneadapt: Scene-aware adaptation of human motion diffusion](https://arxiv.org/abs/2510.13044)** | 3DV 2027 (Accepted) | — | — |

</details>

<details>
<summary><strong>2026</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Party: Partguidance for expressive text-to-motion synthesis](https://openaccess.thecvf.com/content/CVPR2026/papers/Heo_ParTY_Part-Guidance_for_Expressive_Text-to-Motion_Synthesis_CVPR_2026_paper.pdf)** | CVPR 2026 | — | [Project](https://visualsciencelab-khu.github.io/ParTY_project/) |
| **[Interedit: Navigating text-guided 3d dyadic human motion editing](https://publikationen.bibliothek.kit.edu/1000197935)** | ECCV 2026 | — | — |
| **[Mmg-vl: A vision-language driven approach for multi-person motion generation](https://ojs.aaai.org/index.php/AAAI/article/download/38156/42118)** | AAAI 2026 | — | — |
| **[Scalemogen: Autoregressive next-scale prediction for human motion generation](https://inwoohwang.me/ScaleMoGen/)** | ECCV 2026 | — | [Project](https://inwoohwang.me/ScaleMoGen/) |
| **[Scemos: Scene-aware 3d human motion synthesis by planning with geometry-grounded tokens](https://arxiv.org/abs/2602.20476)** | CVPR 2026 | [GitHub](https://github.com/anindita127/SceMoS) | — |
| **[Hsi-gpt2: A dualgranularity large motion reasoning model with diffusion refinement for human-scene interaction](https://openaccess.thecvf.com/content/CVPR2026/papers/Wang_HSI-GPT2_A_Dual-Granularity_Large_Motion_Reasoning_Model_with_Diffusion_Refinement_CVPR_2026_paper.pdf)** | CVPR 2026 | — | — |
| **[Infbagel: Human-object-scene interaction generation with dynamic perception and iterative refinement](https://openreview.net/pdf?id=TeyHNq4WlI)** | ICLR 2026 | — | [Project](https://yudezou.github.io/InfBaGel-page/) |
| **[The quest for generalizable motion generation: Data, model, and evaluation](https://openreview.net/pdf?id=KNke6Pkq4o)** | ICLR 2026 | — | — |
| **[Romo: A large-scale, richly organized dataset and semantic taxonomy for human motion generation](https://arxiv.org/abs/2605.26241)** | CVPR 2026 | — | — |
| **[Motionmaster: Generalizable text-driven motion generation and editing](https://openaccess.thecvf.com/content/CVPR2026/papers/Jiang_MotionMaster_Generalizable_Text-Driven_Motion_Generation_and_Editing_CVPR_2026_paper.pdf)** | CVPR 2026 | — | — |
| **[Opent2m: No-frill motion generation with open-source, large-scale, high-quality data](https://arxiv.org/abs/2603.18623)** | CVPR 2026 | — | — |
| **[Show3d: Capturing scenes of 3d hands and objects in the wild](https://openaccess.thecvf.com/content/CVPR2026/papers/Rim_SHOW3D_Capturing_Scenes_of_3D_Hands_and_Objects_in_the_CVPR_2026_paper.pdf)** | CVPR 2026 | — | — |
| **[Inter-x++: A comprehensive benchmark for multimodal human-human interaction analysis](https://arxiv.org/abs/2608.20312)** | arXiv 2026 | — | — |
| **[Hiphi: A large-scale benchmark for high-precision human motion and object-interaction](https://noitom-robotics.github.io/hiphi/)** | CoRL 2026 | — | — |
| **[Interpose: Learning to generate human-object interactions from large-scale web videos](https://arxiv.org/abs/2509.00767)** | 3DV 2026 | — | — |

</details>

<details>
<summary><strong>2025</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Snapmogen: Human motion generation from expressive texts](https://papers.neurips.cc/paper_files/paper/2025/hash/9028b8a3ca98f58e373f0c1497a17448-Abstract-Conference.html)** | NeurIPS 2025 | — | — |
| **[Intend to move: A multimodal dataset for intention-aware human motion understanding](https://proceedings.neurips.cc/paper_files/paper/2025/hash/0743b22dad0ac0ffe0d194153568f641-Abstract-Datasets_and_Benchmarks_Track.html)** | NeurIPS 2025 | — | — |
| **[Interactmove: Text-controlled human-object interaction generation in 3d scenes with movable objects](https://arxiv.org/abs/2509.23612)** | ACM MM 2025 | — | [Project](https://cxhcmhhh.github.io/InteractMoveProject/) |
| **[A unified framework for motion reasoning and generation in human interaction](https://openaccess.thecvf.com/content/ICCV2025/papers/Park_A_Unified_Framework_for_Motion_Reasoning_and_Generation_in_Human_ICCV_2025_paper.pdf)** | ICCV 2025 | — | [Project](https://molam-motion-language.github.io/) |
| **[Hoigpt: Learning long-sequence hand-object interaction with language models](https://openaccess.thecvf.com/content/CVPR2025/papers/Huang_HOIGPT_Learning_Long-Sequence_Hand-Object_Interaction_with_Language_Models_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/Mingzhen-Huang/HOIGPT) | — |
| **[Hoi-diff: Text-driven synthesis of 3d human-object interactions using diffusion models](https://openaccess.thecvf.com/content/CVPR2025W/HuMoGen/papers/Peng_HOI-Diff_Text-Driven_Synthesis_of_3D_Human-Object_Interactions_using_Diffusion_Models_CVPRW_2025_paper.pdf)** | CVPRW 2025 | [GitHub](https://github.com/neu-3dvi/HOI-Diff) | — |
| **[Uniinter: unifying 3d human motion synthesis across diverse interaction contexts](https://arxiv.org/abs/2511.13032)** | SIGGRAPH Asia 2025 | — | — |
| **[Go to zero: Towards zero-shot motion generation with million-scale data](https://openaccess.thecvf.com/content/ICCV2025/papers/Fan_Go_to_Zero_Towards_Zero-shot_Motion_Generation_with_Million-scale_Data_ICCV_2025_paper.pdf)** | ICCV 2025 | — | — |
| **[Finemotion: A dataset and benchmark with both spatial and temporal annotation for fine-grained motion generation and editing](https://arxiv.org/abs/2507.19850)** | ICCV 2025 | [GitHub](https://github.com/CVI-SZU/FineMotion) | — |
| **[Scaling large motion models with million-level human motions](https://proceedings.mlr.press/v267/wang25fb.html)** | ICML 2025 | — | — |
| **[Parahome: Parameterizing everyday home activities towards 3d generative modeling of human-object interactions](https://openaccess.thecvf.com/content/CVPR2025/papers/Kim_ParaHome_Parameterizing_Everyday_Home_Activities_Towards_3D_Generative_Modeling_of_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/snuvclab/ParaHome) | — |
| **[Interact: Advancing large-scale versatile 3d human-object interaction generation](https://openaccess.thecvf.com/content/CVPR2025/papers/Xu_InterAct_Advancing_Large-Scale_Versatile_3D_Human-Object_Interaction_Generation_CVPR_2025_paper.pdf)** | CVPR 2025 | [GitHub](https://github.com/wzyabcas/InterAct) | [Project](https://sirui-xu.github.io/InterAct/) |
| **[Pa-hoi: A physics-aware human and object interaction dataset](https://acmmm2025.org/accepted-papers-datasets/)** | ACM MM 2025 | — | — |
| **[Interact: A large-scale dataset of dynamic, expressive and interactive activities between two people in daily scenarios](https://arxiv.org/abs/2509.05747)** | PACM CGIT 2025 | — | [Project](https://hku-cg.github.io/interact/) |
| **[Perceiving and acting in first-person: A dataset and benchmark for egocentric human-object-human interactions](https://openaccess.thecvf.com/content/ICCV2025/papers/Xu_Perceiving_and_Acting_in_First-Person_A_Dataset_and_Benchmark_for_ICCV_2025_paper.pdf)** | ICCV 2025 | — | — |
| **[Motion-x++: A large-scale multimodal 3d whole-body human motion dataset](https://arxiv.org/abs/2501.05098)** | arXiv 2025 | — | — |
| **[Embody 3d: A large-scale multimodal motion and behavior dataset](https://arxiv.org/abs/2510.16258)** | arXiv 2025 | — | — |
| **[Closd: Closing the loop between simulation and diffusion for multi-task character control](https://openreview.net/notes/edits/attachment?id=IUFKJ3nzIG&name=pdf)** | ICLR 2025 | — | — |
| **[Collage: Collaborative humanagent interaction generation using hierarchical latent diffusion and language models](https://ieeexplore.ieee.org/abstract/document/11128777/)** | ICRA 2025 | — | — |

</details>

<details>
<summary><strong>2024</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Multi-track timeline control for text-driven 3d human motion generation](https://openaccess.thecvf.com/content/CVPR2024W/HuMoGen/papers/Petrovich_Multi-Track_Timeline_Control_for_Text-Driven_3D_Human_Motion_Generation_CVPRW_2024_paper.pdf)** | CVPRW 2024 | — | [Project](https://xbpeng.github.io/projects/STMC/index.html) |
| **[F-hoi: Toward finegrained semantic-aligned 3d human-object interactions](https://arxiv.org/abs/2407.12435)** | ECCV 2024 | — | [Project](https://f-hoi.github.io/) |
| **[Text2hoi: Text-guided 3d motion generation for hand-object interaction](https://openaccess.thecvf.com/content/CVPR2024/papers/Cha_Text2HOI_Text-guided_3D_Motion_Generation_for_Hand-Object_Interaction_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/JunukCha/Text2HOI) | [Project](https://junukcha.github.io/project/text2hoi/) |
| **[Intercontrol: Zero-shot human interaction generation by controlling every joint](https://proceedings.neurips.cc/paper_files/paper/2024/hash/be41269a9fe258f1ecba663b0b402322-Abstract-Conference.html)** | NeurIPS 2024 | [GitHub](https://github.com/zhenzhiwang/intercontrol) | — |
| **[Generating human motion in 3d scenes from text descriptions](https://openaccess.thecvf.com/content/CVPR2024/papers/Cen_Generating_Human_Motion_in_3D_Scenes_from_Text_Descriptions_CVPR_2024_paper.pdf)** | CVPR 2024 | [GitHub](https://github.com/zju3dv/text_scene_motion) | — |
| **[Autonomous character-scene interaction synthesis from text instruction](https://asia.siggraph.org/2024/presentation/?id=papers_382&sess=sess114)** | SIGGRAPH Asia 2024 | [GitHub](https://github.com/hygenie1228/LINGO) | — |
| **[Cg-hoi: Contact-guided 3d human-object interaction generation](https://openaccess.thecvf.com/content/CVPR2024/papers/Diller_CG-HOI_Contact-Guided_3D_Human-Object_Interaction_Generation_CVPR_2024_paper.pdf)** | CVPR 2024 | — | — |
| **[Himo: A new benchmark for full-body human interacting with multiple objects](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/00564.pdf)** | ECCV 2024 | — | [Project](https://lvxintao.github.io/himo/) |
| **[Inter-x: Towards versatile human-human interaction analysis](https://openaccess.thecvf.com/content/CVPR2024/papers/Xu_Inter-X_Towards_Versatile_Human-Human_Interaction_Analysis_CVPR_2024_paper.pdf)** | CVPR 2024 | — | [Project](https://liangxuy.github.io/inter-x/) |
| **[Scaling up dynamic human-scene interaction modeling](https://openaccess.thecvf.com/content/CVPR2024/papers/Jiang_Scaling_Up_Dynamic_Human-Scene_Interaction_Modeling_CVPR_2024_paper.pdf)** | CVPR 2024 | — | — |
| **[Laserhuman: language-guided sceneaware human motion generation in free environment](https://arxiv.org/abs/2403.13307)** | arXiv 2024 | — | — |
| **[Contact-aware human motion generation from textual descriptions](https://arxiv.org/abs/2403.15709)** | arXiv 2024 | — | — |
| **[Motion generation from fine-grained textual descriptions](https://aclanthology.org/2024.lrec-main.1016/)** | LREC-COLING 2024 | — | — |
| **[Clam: An open-source library for performance evaluation of text-driven human motion generation](https://xiaodongchen.cn/paper/MM24_CLaM.pdf)** | ACM MM 2024 | — | — |
| **[Motionfix: Text-driven 3d human motion editing](https://asia.siggraph.org/2024/presentation/?id=papers_114&sess=sess223)** | SIGGRAPH Asia 2024 | — | [Project](https://motionfix.is.tue.mpg.de/) |
| **[Text to blind motion](https://proceedings.neurips.cc/paper_files/paper/2024/file/1d4c4047f5d82699cf01b19c991ec56d-Paper-Datasets_and_Benchmarks_Track.pdf)** | NeurIPS 2024 | — | — |
| **[Controllable human-object interaction synthesis](https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/05720.pdf)** | ECCV 2024 | — | — |
| **[Intergen: Diffusionbased multi-human motion generation under complex interactions](https://tr3e.github.io/intergen-page/)** | IJCV 2024 | [GitHub](https://github.com/tr3e/intergen) | — |

</details>

<details>
<summary><strong>2023</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Role-aware interaction generation from textual description](https://openaccess.thecvf.com/content/ICCV2023/papers/Tanaka_Role-Aware_Interaction_Generation_from_Textual_Description_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/line/Human-Interaction-Generation) | — |
| **[Finemogen: Fine-grained spatio-temporal motion generation and editing](https://proceedings.neurips.cc/paper_files/paper/2023/file/2d52879ef2ba487445ca2e143b104c3b-Paper-Conference.pdf)** | NeurIPS 2023 | [GitHub](https://github.com/MotrixLab/FineMoGen) | [Project](https://mingyuan-zhang.github.io/projects/FineMoGen.html) |
| **[Guided motion diffusion for controllable human motion synthesis](https://xplorestaging.ieee.org/document/10378052/)** | ICCV 2023 | — | — |
| **[Motion-x: A large-scale 3d expressive whole-body human motion dataset](https://proceedings.neurips.cc/paper_files/paper/2023/file/4f8e27f6036c1d8b4a66b5b3a947dd7b-Paper-Datasets_and_Benchmarks.pdf)** | NeurIPS 2023 | [GitHub](https://github.com/IDEA-Research/Motion-X) | [Project](https://motion-x-dataset.github.io/) |
| **[Object motion guided human motion synthesis](https://github.com/lijiaman/omomo_release)** | ACM TOG 2023 | — | — |
| **[Arctic: A dataset for dexterous bimanual hand-object manipulation](https://openaccess.thecvf.com/content/CVPR2023/papers/Fan_ARCTIC_A_Dataset_for_Dexterous_Bimanual_Hand-Object_Manipulation_CVPR_2023_paper.pdf)** | CVPR 2023 | — | [Project](https://arctic.is.tue.mpg.de/) |
| **[Full-body articulated human-object interaction](https://openaccess.thecvf.com/content/ICCV2023/papers/Jiang_Full-Body_Articulated_Human-Object_Interaction_ICCV_2023_paper.pdf)** | ICCV 2023 | — | — |
| **[Tmr: Text-to-motion retrieval using contrastive 3d human motion synthesis](https://openaccess.thecvf.com/content/ICCV2023/papers/Petrovich_TMR_Text-to-Motion_Retrieval_Using_Contrastive_3D_Human_Motion_Synthesis_ICCV_2023_paper.pdf)** | ICCV 2023 | [GitHub](https://github.com/Mathux/TMR) | [Project](https://mathis.petrovich.fr/tmr) |

</details>

<details>
<summary><strong>2022</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Humanise: Language-conditioned human motion generation in 3d scenes](https://proceedings.neurips.cc/paper_files/paper/2022/file/6030db5195150ac86d942186f4abdad8-Paper-Conference.pdf)** | NeurIPS 2022 | [GitHub](https://github.com/Silverster98/HUMANISE) | — |
| **[Generating diverse and natural 3d human motions from text](https://openaccess.thecvf.com/content/CVPR2022/papers/Guo_Generating_Diverse_and_Natural_3D_Human_Motions_From_Text_CVPR_2022_paper.pdf)** | CVPR 2022 | [GitHub](https://github.com/EricGuo5513/text-to-motion) | [Project](https://ericguo5513.github.io/text-to-motion/) |
| **[Behave: Dataset and method for tracking human object interactions](https://openaccess.thecvf.com/content/CVPR2022/papers/Bhatnagar_BEHAVE_Dataset_and_Method_for_Tracking_Human_Object_Interactions_CVPR_2022_paper.pdf)** | CVPR 2022 | — | [Project](https://virtualhumans.mpi-inf.mpg.de/behave/) |

</details>

<details>
<summary><strong>2021</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Babel: Bodies, action and behavior with english labels](https://openaccess.thecvf.com/content/CVPR2021/papers/Punnakkal_BABEL_Bodies_Action_and_Behavior_With_English_Labels_CVPR_2021_paper.pdf)** | CVPR 2021 | — | — |

</details>

<details>
<summary><strong>2020</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Grab: A dataset of whole-body human grasping of objects](https://www.ecva.net/papers/eccv_2020/papers_ECCV/papers/123490562.pdf)** | ECCV 2020 | — | [Project](https://grab.is.tuebingen.mpg.de/) |

</details>

<details>
<summary><strong>2017</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Gans trained by a two time-scale update rule converge to a local nash equilibrium](https://proceedings.neurips.cc/paper_files/paper/2017/hash/8a1d694707eb0fefe65871369074926d-Abstract.html)** | NeurIPS 2017 | — | — |

</details>

<details>
<summary><strong>2016</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[The kit motion-language dataset](https://pubmed.ncbi.nlm.nih.gov/27992262/)** | Big Data 2016 | — | [Project](https://motion-annotation.humanoids.kit.edu/dataset/) |

</details>

<details>
<summary><strong>2014</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Human3. 6m: Large scale datasets and predictive methods for 3d human sensing in natural environments](https://pubmed.ncbi.nlm.nih.gov/26353306/)** | TPAMI 2014 | — | — |

</details>

[Back to top](#top)

<a name="literature-5"></a>

### Background and Related Surveys

<details>
<summary><strong>2026</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[A survey on human interaction motion generation](https://arxiv.org/abs/2503.12763)** | IJCV 2026 | — | — |

</details>

<details>
<summary><strong>2025</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[3d human interaction generation: A survey](https://arxiv.org/abs/2503.13120)** | arXiv 2025 | — | — |

</details>

<details>
<summary><strong>2024</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Human motion generation: A survey](https://pubmed.ncbi.nlm.nih.gov/37938938/)** | TPAMI 2024 | — | — |

</details>

<details>
<summary><strong>2023</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Flow matching for generative modeling](https://openreview.net/pdf?id=PqvMRDCJT9t)** | ICLR 2023 | — | — |
| **[Human motion diffusion model](https://openreview.net/forum?id=SJ1kSyO2jwu)** | ICLR 2023 | [GitHub](https://github.com/GuyTevet/motion-diffusion-model) | — |

</details>

<details>
<summary><strong>2022</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Maskgit: Masked generative image transformer](https://openaccess.thecvf.com/content/CVPR2022/papers/Chang_MaskGIT_Masked_Generative_Image_Transformer_CVPR_2022_paper.pdf)** | CVPR 2022 | — | — |

</details>

<details>
<summary><strong>2020</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Denoising diffusion probabilistic models](https://proceedings.neurips.cc/paper/2020/hash/4c5bcfec8584af0d967f1ab10179ca4b-Abstract.html)** | NeurIPS 2020 | — | — |

</details>

<details>
<summary><strong>2017</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Neural discrete representation learning](https://proceedings.neurips.cc/paper/2017/hash/7a98af17e63a0ac09ce2e96d03992fbc-Abstract.html)** | NeurIPS 2017 | — | — |
| **[Attention is all you need](https://papers.nips.cc/paper_files/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html)** | NeurIPS 2017 | — | — |

</details>

<details>
<summary><strong>2015</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Variational inference with normalizing flows](https://proceedings.mlr.press/v37/rezende15.html)** | ICML 2015 | — | — |

</details>

<details>
<summary><strong>2014</strong></summary>

| Paper | Venue | Code | Project |
|---|---|---|---|
| **[Generative adversarial nets](https://papers.neurips.cc/paper/2014/hash/f033ed80deb0234979a61f95710dbe25-Abstract.html)** | NeurIPS 2014 | — | — |
| **[Auto-encoding variational bayes](https://dare.uva.nl/id/cf65ba0f-d88f-4a49-8ebd-3a7fce86edd7)** | ICLR 2014 | — | — |

</details>

[Back to top](#top)

## Star History

![Star History Chart](https://api.star-history.com/svg?repos=yj04-r/T2M-FineGrained-Survey&type=Date&v=20261231)
