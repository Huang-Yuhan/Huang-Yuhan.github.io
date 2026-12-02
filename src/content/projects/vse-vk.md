---
title: "VSE-VK"
priority: 1
group: "图形学与软件工程"
tech: "C++ / Vulkan 1.4 / ImGui"
summary: "参考 UE5 Nanite 的虚拟几何系统，在 Vulkan 编辑器中按视图选择可见的网格簇和细节层级。"
cover: "vse-vk-dragon-ready"
anchor: "vse-vk"
context: "参考 UE5 Nanite 的虚拟几何渲染实验"
---

我们用 Vulkan 1.4 开发游戏引擎与场景编辑器，参考 Unreal Engine 5 的 Nanite 实现虚拟几何。引擎将导入的 OBJ 或 FBX 静态网格组织成簇层级，GPU 根据相机视角和屏幕空间误差选择要绘制的簇。高精度几何按页载入，缺页时由父级几何覆盖对应区域。

![VSE-VK 编辑器在 Game View 中绘制 Stanford Dragon，左侧是场景层级，右侧是属性面板](/covers/vse-vk-dragon-ready.webp)

### GPU 为这条龙选择了多少几何？

在 Stanford Dragon 的一次固定视角测试里，强制使用最细层级时，GPU 选中了 **871,414 个三角形**。保持相机不动，改用 **1 像素**的屏幕空间误差阈值后，选中 **53,354 个三角形**。切换到 Cluster LOD 调试视图，可以看到同一帧里龙身不同部位分别使用了 LOD 3、4、5。

<div class="vse-comparison">
<figure><img src="/covers/vse-vk-shaded.webp" alt="着色视图中的 Stanford Dragon"><figcaption>着色视图 · 模型外观</figcaption></figure>
<figure><img src="/covers/vse-vk-cluster-lod.webp" alt="绿色、紫色和粉色标出同一条龙各部位使用的细节层级"><figcaption>Cluster LOD · 细节层级</figcaption>
</figure>
</div>

### 同一个模型，两种观察距离

当编辑器相机靠近一个模型，而游戏相机离它很远时，两个视图需要的几何细节也不同。VSE-VK 会提前把网格划分为多个簇，并建立层级。渲染时，GPU 分别为每个视图剔除不可见的簇，再选择合适的细节层级（LOD）。两个视图共享驻留在 GPU 上的场景数据，各自生成画面，最后显示在 ImGui 编辑器中。

[阅读技术文章《从一条龙到一片街区：我们的 Vulkan 引擎 VSE-VK》 →](/blog/vse-vk/)
