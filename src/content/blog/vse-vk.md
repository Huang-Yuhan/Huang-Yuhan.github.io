---
title: "从一条龙到一片街区：我们的 Vulkan 引擎 VSE-VK"
date: 2026-12-03
---

把镜头对准 Stanford Dragon，龙角在屏幕上只占几个像素。为了画出这几个像素，引擎需要保留多少个三角形？在我们的一次固定视角测试里，使用最细几何时选中了 871,414 个三角形，把屏幕空间误差阈值设为 1 像素后，选中了 53,354 个。要看清省下来的三角形去了哪里，可以在编辑器里切换一次视图。

<img src="/covers/vse-vk-dragon-ready.webp" alt="VSE-VK 编辑器中的 Stanford Dragon，中央是游戏相机画面，左侧是场景层级，右侧是属性面板" width="2576" height="1408" loading="lazy">

VSE-VK 是我们用 Vulkan 1.4 开发的游戏引擎与场景编辑器。编辑器有两台相机：一台供开发者在 Scene View 里自由观察，另一台决定 Game View 里的构图。它们也能使用各自的显示模式。这样，我们可以保留游戏画面，同时从另一个视角检查 GPU 选择了哪些几何细节。

## 给细节层级上色

导入网格时，引擎把相邻的三角形组织成簇（Cluster），再为这些簇构建由细到粗的几何层级。绘制时，GPU 根据当前相机估算简化误差投影到屏幕上有多大。这样，同一条龙的身体、角和脚可以使用不同的细节层级（LOD）。

<img src="/covers/vse-vk-shaded.webp" alt="同一测试视角下，Shaded 模式呈现龙身的曲面、鳞片和轮廓" width="922" height="527" loading="lazy">

<img src="/covers/vse-vk-cluster-lod.webp" alt="切到 Cluster LOD 后，龙身的大部分区域呈绿色，角、足和尾部出现其他颜色" width="922" height="527" loading="lazy">

顺着上图里向右伸出的一对龙角看，在下面的调试图里，角尖和头部的颜色不同。每种颜色对应最终画到屏幕上的一个 LOD。这一帧里同时出现了 LOD 3、4、5，其中 LOD 4 覆盖了 57,847 个像素。开头的三角形计数描述整帧的选择，这张图则让我们看到选择发生在模型的哪些部位。

## 缺了一页，龙鼻怎么画？

虚拟几何还有一个实际问题：相机需要看清龙鼻时，那部分高精度数据可能还在加载。我们把几何数据拆成可以独立载入的页，在一次实验中固定相机，专门控制了龙鼻附近两张细节页的载入顺序。

<img src="/covers/vse-vk-dragon-head-cut.webp" alt="两次绘制中的龙鼻，左右两幅图的右上角各自放大了同一片区域" width="954" height="282" loading="lazy">

看两幅图右上角的放大区域，这次颜色用来区分各个簇。左图里，第二张细节页还没到，GPU 用 4 个较粗的簇画出龙鼻。补齐这一页后，右图里同一区域换成了 8 个更细的簇。两次捕获中，这组几何都覆盖了 214 个像素。即使只有一部分细节到达，屏幕上的龙鼻仍然完整。

## 把镜头拉远到一片街区

<img src="/covers/vse-vk-panorama.webp" alt="Bistro 外景的几何调试全景，可以看到成组的建筑、屋顶和街道轮廓" width="922" height="527" loading="lazy">

我们还把 Amazon Lumberyard Bistro 的外景 FBX 合并导入为一个网格。原始街区有 **2,832,120 个三角形**，引擎从 32,878 个最细的簇出发，经过 15 轮归约构建出一个根簇，再把几何上传到 GPU。上图来自编辑器里的远景相机，可以沿屋顶和外墙辨认街区的轮廓。场景资产来自 Amazon Lumberyard Bistro，由 NVIDIA ORCA 分发，采用 CC BY 4.0 许可。[Bistro 资产来源](https://developer.nvidia.com/orca/amazon-lumberyard-bistro)

从龙角上的几个像素到整片街区，VSE-VK 已经可以导入静态网格、构建几何层级，并在编辑器里直接观察 GPU 如何选择和载入细节。虚拟纹理页表、材质与纹理资源是后续的开发方向。

[查看 VSE-VK 项目介绍 →](/projects/vse-vk/)
