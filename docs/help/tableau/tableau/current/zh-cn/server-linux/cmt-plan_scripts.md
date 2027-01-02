---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd17f78e0470ab3764203b8658e614522ed8b60113655a3b78c97667345c53e0
title: 迁移计划：迁移脚本
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7f70e99b59728434167f5a2abae0dfd0e068a789aa0f46cf6a19e6947372f9b
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 迁移计划：迁移脚本

Tableau Content Migration Tool 中迁移计划的下一步是创建要在迁移前后与计划一起运行的任何脚本。

## 步骤 1：迁移之前

屏幕的“Run Pre Migration”部分专用于将在迁移之前运行的脚本。

![启用运行预迁移的设置。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-script-pre.png)

每个字段都有一个帮助图标，可以通过将光标移到该图标上来从中获取信息。若要开始创建迁移前脚本，请选择“Enable”，它随后将激活下面的字段。

#### Working Directory

这是脚本的工作目录。默认目录与迁移计划位于同一文件夹中。单击浏览按钮可选择其他文件夹。“Reset ”按钮可将当前迁移计划文件夹恢复为工作目录。

#### Run

此下拉框允许您选择运行自定义脚本或带参数的可执行文件。

#### Command Executable

如果从“Run ”菜单中选择了“Executable with Parameters”，此字段将出现。这是要在迁移之前运行的命令可执行文件的文件路径。直接键入该路径，或使用浏览按钮查找可执行文件。这是必填字段。

#### Command Parameters

如果从“运行”下拉菜单中选择了“Executable with Parameters”，此字段将出现。在此处输入命令行参数，以便与命令可执行文件一起使用。

#### 脚本

如果从“运行”菜单中选择了“Custom script”， 请在此处输入您的迁移前脚本。它将作为 \*.cmd 文件执行。这是必填字段。

## 步骤 2：迁移之后

屏幕的“Run Post Migration”部分专用于将在迁移之后运行的脚本。

![用于配置迁移后脚本的界面，其中包含可执行文件和参数的字段。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-plan-script-post.png)

每个字段都有一个帮助图标，可以通过将光标移到该图标上来从中获取信息。若要开始创建迁移之后的脚本，请选择“Enable”，它随后将激活下面的字段。

#### Working Directory

这是脚本的工作目录。默认目录与迁移计划位于同一文件夹中。单击浏览按钮可选择其他文件夹。“Reset ”按钮可将当前迁移计划文件夹恢复为工作目录。

#### Run

此下拉框允许您选择运行自定义脚本或带参数的可执行文件。

#### Command Executable

如果从“Run ”菜单中选择了“Executable with Parameters”，此字段将出现。这是要在迁移之前运行的命令可执行文件的文件路径。直接键入该路径，或使用浏览按钮查找可执行文件。这是必填字段。

#### 命令参数

如果从“Run ”菜单中选择了“Executable with Parameters”，此字段将显示。在此处输入命令行参数，以便与命令可执行文件一起使用。

#### 脚本

如果从“Run ”菜单中选择了“Custom script”， 请在此处输入您的迁移之后的脚本。它将作为 \*.cmd 文件执行。这是必填字段。

## 步骤 3：继续执行下一步

准备就绪时，单击“Next”。

![下一步图标。](/tableau/current/zh-cn/server-linux/zh-cn/Img/cmt-icon-next.png)

## 谁可以执行此操作

具有 Explorer 角色或更高级别角色的 Tableau 站点用户。为了迁移内容，您必须在源站点上具有工作簿的**“查看”**和**“下载”/“保存副本”**能力，并在目标站点上具有目标项目的**“查看”**和**“发布”**能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。