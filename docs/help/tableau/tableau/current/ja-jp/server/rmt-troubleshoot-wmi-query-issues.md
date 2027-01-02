---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98a34957df5bf9053e8a2b9a62eff8e414485f516ad5e20ae7e018257093acb0
title: WMI クエリに関する問題のトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-troubleshoot-wmi-query-issues.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-troubleshoot-wmi-query-issues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2a39f8df7b0a933f57db433547e62a16b7864308be08428484d6ea1ea24171d
description: Troubleshoot WMI query issues caused by corrupt performance counters in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# WMI クエリに関する問題のトラブルシューティング

パフォーマンス カウンターが破損している場合、Resource Monitoring Tool エージェントに問題が表示されます。この問題は バックグラウンダーのログ ファイルで報告され、次の例のようになります。

```
{  ...  
"Level":  "Error",  ...  
"RenderedMessage":  "Error getting network adapters",  
"Exception":  "System.Management.ManagementException: * Invalid query  *  
       at System.Management.ManagementException.ThrowWithExtendedInfo(ManagementStatus errorCode) ..."  
...  }
```

これは、サーバー上で一部のパフォーマンス カウンターが欠落していることが原因の可能性があります。これを確認するには、`perfmon.exe` を実行して警告メッセージがないか確認します。

`perfmon.exe` によりパフォーマンス カウンターが欠落していることが確認される場合、すべてのカウンターを再構築して修正を試みることができます。以下を参照してください。

**すべてのパフォーマンス カウンターを再構築する:**

すべてのパフォーマンス カウンターを再構築するには、管理コマンド プロンプトで次のコマンドを入力します。各コマンドを入力した後は Enter を押します。

```
cd c:\windows\system32
lodctr /R
cd c:\windows\sysWOW64
lodctr /R
```

次に、カウンターを Windows Management Instrumentation (WMI) と再同期させます:

```
WINMGMT.EXE /RESYNCPERF
```

最後に、パフォーマンス ログとアラート サービスを停止して再起動します。

## 実行可能なユーザー

WMI クエリの問題をトラブルシューティングするには、マシンの管理者と Resource Monitoring Tool 管理者である必要があります。