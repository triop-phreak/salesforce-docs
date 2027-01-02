---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a19d532ce94b381fe9a159a5069030f2a5332d23d31e659ff0583748f1ea027
title: RMT Server 初始化脚本选项
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79ec7c11cd9d7b5b3443afb327d691bf7f292d71a0414b17d649e6151ca6b26c
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# RMT Server 初始化脚本选项

安装 RMT Server 后，您需要初始化服务器。默认情况下，运行初始化脚本时必须包括的唯一必需标志是 `--accepteula`。其他选项使您可以根据您的环境和企业的安全要求灵活地自定义安装。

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

\--enable-fips

**版本：**版本 2025.3.0 中新增。仅限 RHEL 8 Linux。有关详细信息，请参见[Tableau Resource Monitoring Tool 中的 FIPS 合规性](https://help.tableau.com/current/server-linux/zh-cn/rmt-fips-compliance.htm)。

可选。

在 RHEL 8 计算机上安装时，在 RMT 中启用 FIPS 模式。

\--rmt-authorized-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有安装基础安装目录和 `install_dir/prerequisites` 文件夹的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtmasterapp`”或 `--default-group` 值

\--rmt-config-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/master/config` 目录的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtmasterconfig`”或 `--default-group` 值

\--rmt-logs-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/master/logs` 目录的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtmasterlogs`”或 `--default-group` 值

\--rmt-openssl-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/prerequisites/openssl` 目录的组的名称。

默认值：“`rmtopenssl`”或 `--default-group` 值

\--rmt-postgres-app-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/prerequisites/postgresql13` 目录的组的名称。

默认值：“`rmtpostgresapp`”或 `--default-group` 值

\--rmt-postgres-data-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 install\_dir/master/logs 目录的组的名称。如果指定，则还必须指定 `--unprivileged-user`。

默认值：“`rmtmasterlogs`”或 `--default-group` 值

\--rmt-rabbitmq-app-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/prerequisites/rabbitmq` 目录的组的名称。

默认值：“`rmtrabbitmqapp`”或 `--default-group` 值

\--rmt-rabbitmq-data-group=<值>

**版本：**版本 2023.1.0 中新增。

可选。

拥有 `install_dir/data/rabbitmq` 目录的组的名称。

默认值：“`rmtrabbitmqdata`”或 `--default-group` 值

\--unprivileged-user=<值>

**版本：**版本 2023.1.0 中新增。

可选。

运行 Tableau RMT Master 的非特权用户帐户的名称。初始化 RMT 后无法更改帐户。

默认值：“`tabrmt-master`”