---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c0ebc7469a27b19ef3174cf627f02e478560fb34bda11f0327fb2279e600f554
title: ポリシー作成時のアーキタイプエラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/troubleshooting-archetype-error-when-creating-policy.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/troubleshooting-archetype-error-when-creating-policy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9371cf948985421e23e054f0a91dc5d9a1fcce7c4357b9bf11b4da0b28389a96
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# ポリシー作成時のアーキタイプエラー

ポリシーの作成時に既存のファイルがあるディレクトリからアーキタイプを実行しようとすると、「Directory already exists (ディレクトリがすでに存在します)」というエラーが発生する場合があります。このエラーは、環境にインストールされている Maven のバージョンによって異なる可能性があります。

次のコードスニペットは、maven-archetype-plugin バージョン 3.1.1 で生成されたエラーを示しています。

```text
mvn -Parchetype-repository archetype:generate \
[INFO] Parameter: basedir, Value: C:\Users\32481\AnypointStudio\studio-workspace\mycustompolicy
[INFO] Parameter: package, Value: mule-policy
[INFO] Parameter: groupId, Value: 6344d2e6-eff9-4020-b792-719c463d5b92
[INFO] Parameter: artifactId, Value: ClientIdCustomPolicy
[INFO] Parameter: packageName, Value: mule-policy
[INFO] Parameter: version, Value: 1
[INFO]
[INFO] ------------------------------------------------------------------------
[INFO] Skipping mycustompolicy
[INFO] This project has been banned from the build due to previous failures.
[INFO] ------------------------------------------------------------------------
[INFO] ------------------------------------------------------------------------
[INFO] BUILD FAILURE
[INFO] ------------------------------------------------------------------------
[INFO] Total time: 05:14 min
[INFO] Finished at: 2019-07-03T14:07:26+08:00
[INFO] ------------------------------------------------------------------------
[ERROR] Failed to execute goal org.apache.maven.plugins:maven-archetype-plugin:3.1.1:generate (default-cli) on project mycustompolicy: Directory ClientIdCustomPolicy already exists - please run from a clean directory -> [Help 1]
[ERROR]
[ERROR] To see the full stack trace of the errors, re-run Maven with the -e switch.
[ERROR] Re-run Maven using the -X switch to enable full debug logging.
[ERROR]
[ERROR] For more information about the errors and possible solutions, please read the following articles:
[ERROR] [Help 1] http://cwiki.apache.org/confluence/display/MAVEN/MojoFailureException.
```

## [](#原因)原因

この問題は、アーキタイプが配置されるディレクトリがすでに存在するために発生します。そのディレクトリは、以前のアーキタイプの実行試行中に作成された可能性があります。

## [](#解決策)解決策

この問題を解決するには、既存のアーキタイプディレクトリを削除して、コマンドを再実行します。