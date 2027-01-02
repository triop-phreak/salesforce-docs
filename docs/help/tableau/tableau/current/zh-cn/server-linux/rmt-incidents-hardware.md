---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 743aa51d7dbc8963805708919fcf5483c43fe94cf97a9cb49f3f545e177c2982
title: 硬件
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd080a9a7b0568d34b48e25a01ad8fe49144828ca97a520a15c2838e19ec062c
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 硬件事件

_Hardware_ 事件监视服务器本身。可以使用这些事件来帮助确定可能影响 Tableau Server 性能的服务器问题。

您可以为以下问题设置阈值：

- CPU 使用率
- 可用内存
- 内存使用率
- 可用磁盘空间

默认情况下，在安装新的 Tableau Resource Monitoring Tool 时将配置以下事件：

- 当可用磁盘空间在 10 分钟或更长时间内低于 10 GB 时，将记录警告事件，当可用磁盘在 10 分钟或更长时间内低于 5 GB 时，将记录严重事件。
- 当可用内存低于 8 GB 超过 10 分钟时，将记录警告事件。
- 当整个服务器的 CPU 使用率为 80% 或更多 5 分钟时，将记录警告事件。

**注意：**与内存相关的事件以字节的二进制倍数进行配置。

您可以使用 RMT Server Web 界面或通过更新配置文件 `config.json` 来配置阈值。

若要设置硬件事件的阈值，请在**“管理”**菜单下选择**“配置”，**并转到**“事件”**选项卡。

对于**“CPU 使用率”**，设置以下内容：

若要设置硬件事件的阈值，请在**“管理”**菜单下选择**“配置”，**并转到**“事件”**选项卡。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>进程</b></td><td>必需</td><td>该阈值适用于整个 ableau Server 或指定的单个进程。</td></tr><tr><td><b>开始阈值</b></td><td>必需</td><td>CPU 使用率必须超过创建和监视事件之前指定的值。为此阈值设置百分比和持续时间。</td></tr><tr><td><b>结束阈值</b></td><td>可选</td><td>CPU 使用率必须低于事件被视为已解决之前指定的值。</td></tr></tbody></table>

对于“**可用内存**”，设置以下内容：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>开始阈值</b></td><td>必需</td><td>可用内存必须低于创建和监视事件之前指定的值。为此阈值设置百分比和持续时间。</td></tr><tr><td><b>结束阈值</b></td><td>可选</td><td>可用内存必须高于事件被视为已解决之前指定的值。</td></tr></tbody></table>

对于“**内存使用率**”，设置以下内容：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>进程</b></td><td>必需</td><td>该阈值适用于整个 ableau Server 或指定的单个进程。</td></tr><tr><td><b>开始阈值</b></td><td>必需</td><td>内存使用率必须等于在创建和监视事件之前指定的值。为此阈值设置百分比和持续时间。</td></tr><tr><td><b>结束阈值</b></td><td>可选</td><td>内存使用率必须低于事件被视为已解决之前指定的值。</td></tr></tbody></table>

对于“**可用磁盘空间**”，设置以下内容：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>开始阈值</b></td><td>必需</td><td>可用磁盘空间必须低于创建和监视事件之前指定的值。为此阈值设置百分比和持续时间。</td></tr><tr><td><b>结束阈值</b></td><td>可选</td><td>可用磁盘空间必须高于事件被视为已解决之前指定的值。</td></tr></tbody></table>

对于**“磁盘队列长度”**，设置以下内容：

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>键</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><b>严重程度</b></td><td>必需</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。</p></td></tr><tr><td><b>开始阈值</b></td><td>必需</td><td>磁盘队列长度必须等于在创建和监视事件之前指定的值。为此阈值设置百分比和持续时间。</td></tr><tr><td><b>结束阈值</b></td><td>可选</td><td>磁盘队列长度必须低于事件被视为已解决之前指定的值。</td></tr></tbody></table>

定义两个硬件事件的示例 `config.json` 代码段：

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- “**DiskSpaceAvailableKB**”事件将在可用磁盘空间不足 10 GB 时触发警告。
- **ProcessorTimePercent** 事件将在 CPU 使用率至少达到 95% 超过 5 分钟时触发警告。当 CPU 使用率低于 90% 5 秒后，该事件将被视为已解决。

默认设置可能满足也可能不满足您的要求，并且可以根据您的环境进行更改。例如，为了使其标识符为“staging-environment”的环境在可用磁盘空间不足 2 GB 时触发警告，则配置将类似于如下：

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>键</th><th>数据类型</th><th>是否必需？</th><th>描述</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>字符串</td><td>必需</td><td><p>要监视的硬件事件的标识符。可用选项包括：</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>字符串</td><td>可选</td><td><p>请参见<a href="https://help.tableau.com/current/server-linux/zh-cn/rmt-incidents-index-incidents.htm#incident-severity-levels">事件严重程度级别</a>。默认值：<code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>数字</td><td>必需</td><td>在对事件监视之前必须超过的阈值。</td></tr><tr><td><code>thresholdDuration</code></td><td>数字</td><td>可选</td><td>在触发事件之前要对相关情况进行监视的时长（以毫秒为单位）。如果未指定，则一达到 <code>threshold</code> 就会触发事件。</td></tr><tr><td><code>endThreshold</code></td><td>数字</td><td>可选</td><td>在事件被视为已解决之前必须超过的阈值。</td></tr><tr><td>endThresholdDuration</td><td>数字</td><td>可选</td><td>在完成事件之前要对相关情况进行监视的时长（以毫秒为单位）。如果未指定，则一达到 <code>endThreshold</code> 事件就将解决。如果未定义 <code>endThreshold</code>，则使用 <code>threshold</code>。</td></tr></tbody></table>

## 谁可以执行此操作

具有**服务器/环境管理**角色的Resource Monitoring Tool管理员或Resource Monitoring Tool用户。