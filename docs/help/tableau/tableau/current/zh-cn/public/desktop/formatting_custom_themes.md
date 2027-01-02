---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5275456b886f5fae9c6f21aa09819098c95af8c4398251d718cbe5d0c1b47fb
title: 使用自定义格式设置主题
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/formatting_custom_themes.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/formatting_custom_themes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f868050a9e18b3960c5b576d2152f23cfbc9afa3382710a512fa42aba555b929
description: Use custom formatting themes to apply consistent formatting across workbooks.
---
[跳转到主要内容](#main-content)

# 使用自定义格式设置主题

Tableau 安装了许多格式设置选项，以便您可以自定义可视化项和仪表板以满足您的需求。如果您对许多工作簿使用相同的格式，或者您有更适合您的业务的特殊字体和颜色，则可以使用自定义格式设置主题来节省时间。自定义主题可快速将您的格式设置选择应用到整个 Tableau 工作簿。

您可以通过导入指定格式设置选择的 JSON 文件将自定义主题添加到 Tableau 工作簿。同样，如果您正在查看工作簿并且想要在另一个工作簿上使用相同的主题，则可以导出自定义主题文件。

注意：此功能仅在 Tableau Desktop 2025.1 中可用。

## 导入自定义主题

1. 打开 Tableau Desktop 并创建工作表。
2. 从工具栏中选择“格式”。
3. 选择“导入自定义主题...”  
      
    ![选择了“导入自定义主题”选项的格式菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_import_customtheme.png)
4. 选择要导入的 JSON 文件并选择“打开”。
    
    出现一个对话框，其中有以下选项：“覆盖” 或者“保留”您所做的任何现有格式设置编辑。  
      
    ![对话框提供使用自定义主题来替换或维护当前格式设置的选择。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_override_customtheme.png)
    
    您可以选择让自定义主题覆盖在导入自定义主题之前对 Tableau 工作簿所做的任何格式设置更改。您还可以选择在导入自定义主题之前保留通过格式设置窗格所做的更改。
    
    注意：如果您选择让自定义主题覆盖现有的格式设置编辑，它将只会覆盖您在 JSON 文件中包含的样式更改。它也不会覆盖通过富文本编辑器所做的样式更改。
    
    覆盖：自定义主题文件将覆盖对 Tableau 工作簿所做的任何格式设置。
    
    保留：自定义主题文件将保留对 Tableau 工作簿所做的任何格式设置。
5. 选择“覆盖”或“保留”。

您的自定义主题将导入并将格式设置应用到您的工作簿。

## 导出自定义主题

您可以通过两种方式导出自定义主题：可以导出自定义主题文件，也可以导出应用了自定义主题的工作簿。当您导出主题时，导出文件将包含您在所选工作表上所做的格式设置选择。例如，如果您在工作簿中两个不同的工作表上有不同的格式设置选择，则导出的自定义主题文件将反映导出文件时所选工作表的格式设置选择。仅会导出自定义主题文件中支持且存在的样式元素。

### 导出包含自定义主题的 JSON 文件

1. 从工具栏中选择“格式”。
2. 选择“导出自定义主题...”  
      
    ![选择了“导出自定义主题”选项的格式菜单。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_export_customtheme.png)
3. 转到要保存自定义主题文件的文件夹，然后按“保存”。

您现在可以在本地找到自定义主题文件。该主题文件可以导入到其他工作簿并与其一起使用。

### 导出应用了自定义主题的工作簿

1. 从工作表的工具栏中选择“文件”，然后选择“另存为”。
    
    或者，您可以选择“导出打包工作簿”。
2. 将工作簿另存为 .twb 或 .twbx 文件。

当您在 Tableau 中重新打开工作簿时，将应用自定义主题。

## 创建 JSON 主题文件

JSON 文件是定义自定义主题中的样式的地方。您可以使用自己喜欢的文本编辑器创建一个文件，确保其中包含自定义主题所需的样式元素。使用示例文件作为创建文件的模板。

有许多第三方资源可以帮助您验证文件，例如 https://www.jsonschemavalidator.net。

在[此处](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json)复制验证主题文件所需的 JSON 架构文件。

### 自定义主题文件中要包含的元素

您的自定义主题文件应包含版本、基本主题、样式元素、样式属性和格式设置选择。

#### 版本

自定义主题文件的第一行应该包含版本。从 Tableau 25.1 开始，版本号为 1.0.0，该行应如下所示：“version”: “1.0.0”。

版本号可能会在 Tableau 的未来版本中更新。

#### 基本主题

自定义主题文件的第二个条目应该包含基本主题。基本主题对应于 Tableau 中现有的工作簿主题，并且基于不同版本的 Tableau Desktop。JSON 主题文件中指定的任何格式设置样式都将应用于基础主题之上。

| 基本主题 | 对应 | 主题文件中的条目 |
| --- | --- | --- |
| 平滑 | Tableau Desktop 版本 10.x 及更高版本 | _"base-theme": "smooth"_ |
| 清理 | Tableau Desktop 版本 8.0.x – 9.3.x | _"base-theme": "clean"_ |
| 现代 | Tableau Desktop 版本 3.5 – 7.0。 | _"base-theme": "modern"_ |
| 经典 | Tableau Desktop 版本 1.0 – 3.2 | _"base-theme": "classic"_ |

有关工作簿主题的详细信息，请参见[升级或更改工作簿主题（仅限 Tableau Desktop）](https://help.tableau.com/current/public/desktop/zh-cn/formatting_workbook.htm#Upgrade_or_change_your_workbook_theme)

#### 样式元素

样式元素指定在什么级别应用格式设置选择。例如，所有字体、筛选器标题或仅工具提示字体。请参见样式元素表以获取可供指定的元素列表。

#### 样式属性

样式属性指定您想要应用格式设置选择的样式元素的部分。例如，所有样式元素的字体颜色和字体大小。

请务必检查您所使用的样式元素的属性列表。例如，虽然 highlighter 样式元素支持背景颜色样式属性，但 highlighter-title 元素却不支持。

#### 格式设置选择

格式设置选择指定您想要应用于样式元素和样式属性的内容。例如，字体颜色、字体系列和字体大小。格式设置选择必须以字符串或整数形式输入，具体取决于样式属性。颜色必须以十六进制颜色代码输入，例如 #FF0000。

**字符串**输入类型包含文本。

**整数**输入类型包含整数。

### 自定义主题文件示例

复制

```
{   "version": "1.0.0",    "base-theme": "smooth",    "styles": {        "all": {            "font-color": "#d16302",            "font-family": "Tableau Bold"        },        "worksheet": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "worksheet-title": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "view": {            "background-color": "#ffb370"        }    }}
```

### 自定义主题支持的样式元素

此表包含受支持的样式元素及其对应受支持的样式属性的列表。尽管目前 Tableau 中并非所有样式元素都支持自定义主题，但我们将在未来的版本中添加更多样式元素。当您导入自定义主题文件时，其样式元素将应用于工作簿中的所有工作表。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 137px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">样式元素</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">描述</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">样式属性</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">输入类型</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">格式设置选择</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">all</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">设置整个工作簿的所有字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">worksheet</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置工作表默认字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">worksheet-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置工作表标题字体的格式 。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">tooltip</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置工具提示字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">dashboard-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置仪表板标题的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-weight</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定为 <code>normal</code>或 <code>bold</code> 的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">story-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置故事标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">header</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">设置标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">legend</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置图例正文字体和背景颜色的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">legend-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置所有工作表上的图例标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">filter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置所有工作表上的筛选器正文字体和背景颜色的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">filter-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置所有工作表上的筛选器标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">parameter-ctrl</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置所有工作表上的参数正文字体和背景颜色的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">parameter-ctrl-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置所有工作表上的参数控件标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">highlighter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置所有工作表上的荧光笔正文字体和背景颜色的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Highlighter-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">设置所有工作表上的荧光笔控件标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">page-ctrl-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">设置所有工作表上的页面卡标题字体的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最大长度为 50 个字符的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">gridline</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置视图上的网格线的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定为 <i>on</i> 或 <i>off</i>.的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定为 <i>dotted</i>、<i>dashed</i> 或 <i>solid</i> 的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">zeroline</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">设置视图上的零线的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定为 <i>on</i> 或 <i>off</i>.的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">指定为 <i>dotted</i>、<i>dashed</i> 或 <i>solid</i> 的字符串。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">整数</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">最小值为 1，最大值为 99 的整数。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。此元素还支持两个附加数字以实现透明度，例如 #FF000080。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">设置视图上的标记颜色的格式。</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">view</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">设置视图的背景颜色的格式。</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">字符串</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">遵循十六进制颜色代码格式的字符串，例如 #FF0000。</td></tr></tbody></table>

## 导入自定义主题文件时出现问题

### 我的一些样式元素没有被应用

无法显示字体类型

仅当字体随 Tableau 安装或字体存在于您的环境中时，才会显示字体。

通过富文本编辑器应用了格式设置

如果您通过富文本编辑器而不是通过格式设置窗格应用了格式设置更新，则如果您在应用自定义主题时选择覆盖现有格式设置，则格式设置将保留。发生这种情况是因为样式系统格式设置。

### 无法导入主题文件

主题文件包含错误

错误消息将告诉您错误的位置（例如，字体颜色）。在样式元素表中找到样式元素，并确保样式元素中的输入符合输入类型指南。例如，颜色是字符串数据类型，必须遵循十六进制颜色代码的格式，例如 #FF0000。  
  
![显示验证主题文件时发生错误的位置的错误消息。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/formatting_error_customtheme.png)  

有许多第三方资源可以帮助您验证主题文件，例如 https://www.jsonschemavalidator.net。

在[此处](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json)复制验证主题文件所需的 JSON 架构文件。

主题文件大小太大

允许的最大文件大小为 15000 字节（或 15 KB）。请减少文件大小，然后重试。

主题文件路径太长

文件路径的长度不能超过 256 个字符。减少文件路径的长度并重试。

主题文件名包含无效字符

文件名只能包含字母数字字符、点、破折号、空格和下划线。移除文件名中的任何无效字符，然后重试。