---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 289a26f006c0de711cdcca6a7938b3464d75e7ab939e415690162f6b8ed08394
title: "ステップ 2: Data Cloud を構成して Tableau Next を有効にする"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2563abd94c4a3b0087eb10fbf8a3cf8457a4730d48634a5bce32d37430727ced
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 2: Data Cloud を構成して Tableau Next を有効にする

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Salesforce 管理者、または Tableau Next Admin 権限セットを持つユーザー。

**このステップについて:**Tableau Next は Data 360 を使用して、すべてのデータをホストおよび管理します。有効化と構成が完了したら、Data 360 と Tableau Next の両方で、権限セットをユーザーに付与する必要があります。

**注:** このステップでは、Data 360 を設定するだけです。データは追加しません。Tableau Next を使用するにはデータが必要であるため、このガイドの後半で追加します。

## Salesforce の \[設定\] で Tableau Next を有効にする

**有効にする理由:** このステップでは Tableau Next を有効にします。これは、Tableau Next の権限、機能、データを追加する前に行う必要があります。

設定方法

1. \[設定\] のクイック検索ボックスに「`Tableau Next`」と入力して、\[Tableau Next の設定\] を選択します。
2. Tableau Next を有効にします。
3. Tableau Next で、左下隅の \[管理\] を選択します。
4. \[設定\] をクリックします。
5. \[ベータ版コネクタ\] のトグルをオンにします。

Tableau Next がすでに有効になっている場合は、組織内の誰かが Marketing Cloud のマーケティングパフォーマンスを既に設定している可能性があります。

## Data 360 と Tableau Next の権限セットをユーザーに割り当てる

**理由:** ユーザーが Tableau Next のデータにアクセスするには、Data 360 と Tableau Next の両方の権限が必要です。さまざまなTableau Next権限セットを、必要な Data 360 権限セットにマッピングして、ユーザーがTableau Nextと Data 360 で実行できることを制御します。このステップでは、ユーザーに Tableau Next と Data 360 の両方の権限セットを割り当てます。

これらの権限セットに必要なライセンスについては、「[Tableau Next の権限セットとライセンス](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5)」を参照してください。

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> の権限セット</td><td style="font-weight: bold;"><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>権限セットの説明</td><td style="font-weight: bold;">Data 360 権限セットの要件</td></tr><tr><td>無制限の Tableau 管理者</td><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> [設定] へのアクセスを許可し、本番環境の <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 機能を設定および編集できるようにします。アクセスには、無制限の分析インサイトとエージェント型分析のワークロードが含まれます。</td><td>Data Cloud アーキテクト</td></tr><tr><td>無制限の Tableau プラットフォーム アナリスト</td><td>本番組織の <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 機能への編集アクセス権を付与します。アクセスには、無制限の分析インサイトとエージェント型分析のワークロードが含まれます。</td><td>Data Cloud アーキテクト</td></tr><tr><td>無制限の Tableau セルフサービス アナリスト</td><td>個人組織では <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 機能への編集アクセス権、本番組織では表示のみのアクセス権が付与されます。アクセスには、無制限の分析インサイトとエージェント型分析のワークロードが含まれます。</td><td>Data Cloud ユーザー</td></tr><tr><td>無制限の Tableau セルフサービス利用者</td><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span>機能への閲覧のみのアクセスを許可します。アクセスには、無制限の分析インサイトとエージェント型分析のワークロードが含まれます。</td><td>Data Cloud ユーザー</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> コンシューマー (非従量制)</td><td>ユーザーは <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> のダッシュボード、ワークスペース、およびメトリクスを表示できます。アクセスには、無制限の分析インサイトとエージェント型分析のワークロードが含まれます。</td><td>Data Cloud ユーザー</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 管理者</td><td>ユーザーは <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> を設定してユーザーに権限を割り当てることができ、本番環境の <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 機能に対する編集アクセス権を持ちます。</td><td>Data Cloud アーキテクト</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> プラットフォーム アナリスト</td><td>ユーザーは、本番環境で<span class="mc-variable Variables.TableauNext variable">Tableau Next</span>機能への編集アクセス権を持ちます。</td><td>Data Cloud アーキテクト</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> セルフサービス アナリスト</td><td>ユーザーは <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> のダッシュボード、ワークスペース、およびメトリクスを表示できます。</td><td>Data Cloud ユーザー</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> コンシューマー</td><td>ユーザーは <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> のダッシュボード、ワークスペース、およびメトリクスを表示できます。</td><td>Data Cloud ユーザー</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> 限定されたコンシューマー</td><td>ユーザーは、<span class="mc-variable Variables.TableauNext variable">Tableau Next</span> インテリジェント アプリへの読み取り専用アクセス権を持ちます。</td><td>Data Cloud ユーザー</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> の付属アプリ</td><td>.ユーザーは、事前にパッケージ化された<span class="mc-variable Variables.TableauNext variable">Tableau Next</span>分析を表示できます。</td><td>Data Cloud ユーザー</td></tr></tbody></table>

割り当てる方法

権限を割り当てる前に、ユーザーのリストを作成し、上記の表を使用して、各ユーザーに必要な Tableau Next の権限セットとそれに対応する Data Cloud の権限セットをマッピングします。

1. \[設定\] の \[クイック検索\] ボックスに「`Users` (ユーザー)」と入力し、\[ユーザー\] を選択します。
2. ユーザーを選択し、\[権限セットの割り当て\] をクリックします。
3. \[割り当ての編集\] をクリックします。
4. 上記の表から、そのユーザーの Tableau Next 権限セットを選択します。
5. \[Data Cloud アーキテクト\] 権限セットを選択し、\[追加\] をクリックします。
6. \[Tableau Next 管理者\] または \[Tableau Next Unmetered Admin\] 権限セットを選択し、\[追加\] をクリックします。
7. 作業内容を保存します。

リストの各ユーザーに対してこの手順を繰り返します。

### 権限セットごとにユーザーを追加する

多数のユーザーに権限を割り当てる必要がある場合は、複数のユーザーを権限セットに一度に追加できます。これを行うには、Tableau Next と Data 360 で必要な権限セットごとにユーザーをグループ化し、それらのユーザーを Tableau Next のプラットフォーム アナリストと Data Cloud アーキテクトの両方の権限セットに追加する必要があります。

1. \[設定\] の \[クイック検索\] ボックスに「`Permission`」と入力し、\[権限セット\] を選択します。
2. Tableau Next の適切な権限セットを選択します。
3. \[割り当ての管理\] をクリックします。
4. \[割り当ての追加\] をクリックします。
5. 名前の横にあるチェックボックスをオンにして、1 人または複数のユーザーを選択します。
6. \[割り当て\] をクリックします。
7. 同じユーザーに対してこれらのステップをもう一度実行し、適切な Data Cloud 権限セットを選択します。

## これで完了です。

おめでとうございます! これで、Salesforce 組織に Data Cloud と Tableau Next が設定され、Data Cloud と Tableau Next の権限を持つユーザーが割り当てられました。後のステップで Data Cloud にデータを追加します。次のステップに進み、Tableau Next を最大限に活用する機能を構成します。

「[ステップ 3: 生成 AI の有効化](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_enable_gen_ai.htm)_」に進む_

## リソース

- [Data Cloud 権限セット](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Data 360 でのデータ ソース構成](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Tableau Next の権限セットとライセンス](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)および[ユーザーへの Tableau Next 権限セットの割り当て](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- ビデオ: [Tableau Next管理者セットアップ](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)