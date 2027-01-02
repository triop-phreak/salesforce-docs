---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 858454a9917a5203943d01dd2142b781e9b7907c8dde70ead017f3f8cd95d32a
title: RMT 代理初始化脚本选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-install-init-agent-opts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-install-init-agent-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcc9748dfa056dbbffa18af7733321ed24758427cdda07ba2c0fb026d01a4f64
description: Reference for RMT Agent initialization script options.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# RMT 代理初始化脚本选项

安装 RMT 代理后，您需要初始化代理。默认情况下，运行初始化脚本时必须包括的唯一必需标志是 `--accepteula`。其他选项使您可以根据您的环境和企业的安全要求灵活地自定义安装。

## RMT 代理初始化选项

\--accepteula

必需。

表示您已阅读并接受最终用户许可协议 (EULA) 的条款。

\-a <用户名>

可选。

将提供的用户名添加到适当的组，而不是运行初始化脚本的用户。这使用户可以访问组所拥有的资源。此帐户与运行身份用户帐户不同。

默认值：运行初始化脚本的用户

\-f

可选。

绕过警告消息或分发版本检查。

\-h | -?

可选。

显示脚本的帮助文本。

\-q

可选。

无提示，抑制除错误和警告之外的输出。

\--debug

可选。

出于调试目的，在运行时打印每个命令。产生广泛的输出。

\--default-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

允许授权访问 Tableau RMT 代理的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

\---disable-account-creation

**版本：**版本 2023.1.0 中新增。

可选。

将不会被创建不存在的帐户/组。如果指定，则还必须指定 `--unprivileged-user` 参数以及 `--default-group` 和/或其他 `--rmt-<...>-group` 参数的组合。这些参数引用的用户 ID 和组必须已经存在。

\--rmt-authorized-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有安装基础安装目录和 `install_dir/prerequisites` 文件夹的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtagentapp`”或 `--default-group` 值

\--rmt-config-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/agent/config` 目录的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtagentconfig`”或 `--default-group` 值

\--rmt-logs-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/agent/logs` 目录的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtagentlogs`”或 `--default-group` 值

\--unprivileged-user=<值>

**版本：**版本 2023.1.0 中新增。

可选。

用于运行 Tableau RMT 代理的非特权用户帐户的名称。初始化 RMT 后无法更改帐户。

默认值：“`tabrmt-agent`”