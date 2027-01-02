---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 758a83469df203d1646a888131f7dcc31640132946a58635a42c39a54cd58072
title: 教程：开始使用 Tableau Desktop
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/get-started-tutorial/get-started-tutorial-home.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-home.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45e8fad8791b93a70511734725d5cd9dee0af0fc1ce896998f5ad1cbcd9259ad
description: Overview of the Get Started with Tableau Desktop tutorial and its story.
---
[跳转到主要内容](#main-content)

# 教程：开始使用 Tableau Desktop

##### 了解如何连接到数据、创建数据可视化项、演示您的发现以及与其他人共享您的见解。

本教程演练 Tableau Desktop 的特性和功能。在您演练本教程时，您将在 Tableau 工作簿中创建多个可视化项。您将采取的步骤以及工作将使用的工作簿基于在一家大型零售连锁店总部工作的员工的故事。随着您逐步提出关于您的公司及其业绩的问题，故事随之展开。

您将了解如何连接到 Tableau Desktop 中的数据；构建、呈现和共享某些有用的视图；以及在操作过程中应用关键功能。完成这些步骤预计需要一到三个小时的时间。

## 背景故事...

假设您是一家大型零售连锁店的员工。您的经理刚刚拿到季度销售额报表，并且注意到，某些产品的销售额似乎比其他产品更好，某些地区的利润没有她预期的那样好。您的老板对账面利润感兴趣：您要负责查看总销售额和利润，看看是否能找出对销售额和利润造成影响的因素。

她还要求您确定需要改进的领域，并将您的发现提供给团队。团队可以浏览您的结果并采取行动，以提高公司产品线的销售额和盈利能力。

您将使用 Tableau Desktop 构建一个简单的产品数据视图，按地区建立产品销售额和利润的地图，构建包含您的发现的仪表板，然后创建要呈现的故事。然后，您将在 Web 上分享您的发现，以便远程团队成员能够查看。

展开**“了解更多信息”**部分可查看背景和示例。尝试一下：

了解更多信息：连接到数据

第一次请使用示例 - 超市数据源。（我们将演示如何操作。）在您熟悉 Tableau Desktop 中的核心功能之后，请用您自己的数据尝试运行这些步骤。

如果需要下载 Superstore 数据集，可以从 [Tableau Public 示例数据](https://public.tableau.com/app/learn/sample-data)页面访问该数据集。

<table class="table-list"><thead><tr><th><h2 is="heading-item" :level="2" id="步骤">步骤</h2></th><th></th></tr></thead><tbody><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-connect.htm" class="xref">步骤 1：连接到数据</a></h5><div class="mobile-hide">全面了解开始页面以及如何连接到您的数据。</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-connect.htm" class="link">转至步骤</a></p></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-drag.htm" class="xref">步骤 2：进行拖放以率先观看</a></h5><div class="mobile-hide">开始了解 Tableau 工作区，学习 Tableau 的语言，并开始检查您的数据。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-drag.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-focus.htm" class="xref">步骤 3：关注结果</a></h5><div class="mobile-hide">问更深层次的问题，并使用其他工具来改进您的视图以及深入了解您的数据。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-focus.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-explore.htm" class="xref">步骤 4：通过地理方式浏览您的数据</a></h5><div class="mobile-hide">学习如何在地图上绘制您的数据，看看是否能够发现任何趋势。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-explore.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-drilldown.htm" class="xref">步骤 5：下钻查询至详细信息</a></h5><div class="mobile-hide">下钻查询至数据详细信息并了解如何创建“前”筛选器。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-drilldown.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-build.htm" class="xref">步骤 6：生成仪表板以显示您的见解</a></h5><div class="mobile-hide">了解如何生成仪表板并设置其格式以显示您创建的可视化项。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-build.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-story.htm" class="xref">步骤 7：生成故事以进行演示</a></h5><div class="mobile-hide">了解如何生成故事并设置其格式以演示您的发现。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-story.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-share.htm" class="xref">步骤 8：共享您的发现</a></h5><div class="mobile-hide">在 Tableau Server 或 Tableau Cloud 上与组织共享您的发现，或者在 Tableau Public 上与世人共享。</div></td><td class="table-list__link"><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-share.htm" class="link">转至步骤</a></td></tr><tr><td><h5><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-next.htm" class="xref">学习资料库</a></h5><div class="mobile-hide">现在，您是个数据明星，请用这些额外的资源不断学习。</div></td><td class="table-list__link"><p><a href="https://help.tableau.com/current/guides/get-started-tutorial/zh-cn/get-started-tutorial-next.htm" class="link">转到资料库</a></p></td></tr></tbody></table>