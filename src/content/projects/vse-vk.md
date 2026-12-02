---
title: "VSE-VK"
group: "图形学与软件工程"
tech: "C++ / Vulkan / ImGui"
summary: "参考 UE5 Nanite 的虚拟几何系统，在 Vulkan 编辑器中按视图选择可见的网格簇和细节层级。"
cover: "vse-vk-lod"
anchor: "vse-vk"
context: "参考 UE5 Nanite 的虚拟几何渲染实验"
---

我们参考 Unreal Engine 5 的 Nanite，在 VSE-VK 中实现了基于网格簇（cluster）的虚拟几何渲染。模型放大后，轮廓需要更多三角形来描述；拉远后，较粗的几何也能保留它在屏幕上的主要形状。把网格组织成簇层级后，GPU 就可以针对当前视角选择细节。

<figure style="margin:1.5rem 0">
  <img src="/covers/vse-vk-lod.webp" width="840" height="340" style="display:block;width:100%;height:auto" alt="同一球形轮廓的两种几何精度，左侧三角形密集，右侧较为稀疏">
  <figcaption>几何细节层级原理示意：左侧保留更多三角形，右侧用较少的三角形近似相同轮廓。</figcaption>
</figure>

### 同一个模型，两种观察距离

当编辑器相机靠近一个模型，而游戏相机离它很远时，两个视图需要的几何细节也不同。VSE-VK 会提前把网格划分为多个簇，并建立层级。渲染时，GPU 分别为每个视图剔除不可见的簇，再选择合适的细节层级（LOD）。两个视图共享驻留在 GPU 上的场景数据，各自生成画面，最后显示在 ImGui 编辑器中。
