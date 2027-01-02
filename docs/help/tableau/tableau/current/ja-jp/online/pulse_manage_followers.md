---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0003ed534957d850886bed2290d2cf6f6361f87660ee3c513b6a6273b2de5fd2
title: Tableau Pulse でメトリクスをフォローしてフォロワーを管理する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/ja-jp/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40783837a408e9ae6dbc6bcbc6b7231c58fe4e9547e4dbcb24cda2be0d2237ef
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Pulse でメトリクスをフォローしてフォロワーを管理する

Tableau Pulse メトリクスをフォローすることにより、メトリクスを追跡できます。フォロワーは、メトリクス定義ではなく、各メトリクスに固有のものです。これにより、自分の役割に範囲が設定されているメトリクスをフォローし、関連するインサイトだけを受け取ることができます。そのようにフィルターが組み合わされたメトリクスがまだない場合は、メトリクスをフィルタリングするときに新しいメトリクスを作成します。フォロワーは、参照していた前のメトリクスからは引き継がれないので、新しく作成したメトリクスをフォローする必要があります。メトリクスの作成についての詳細は、[メトリクスの作成](https://help.tableau.com/current/online/ja-jp/pulse_create_metrics.htm#create-metrics)を参照してください。

## メトリクスをフォローする

1. 追跡するメトリクスを開きます。
2. \[フォローする\] を選択します。メトリクス カードの \[その他のアクション\] メニュー (...) を選択し、\[フォローする\] を選択することもできます。

このメトリクスは、Tableau Pulse のホームページとダイジェストに表示されます。ダイジェストの設定についての詳細は、[Tableau Pulse ダイジェストを管理する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#manage-digest)を参照してください。

Tableau Pulse で複数のメトリクスをフォローすると、Tableau Pulse のダイジェストとホームページにインサイト サマリーが表示され、メトリクスの最新情報をすぐに確認することができます。これらのサマリーを表示するには、Tableau 管理者がインサイト サマリーのサイト設定を有効にする必要があります。詳細については、[メトリクスのインサイト サマリーをオンにする](https://help.tableau.com/current/online/ja-jp/pulse_set_up.htm#pulse-insight-summaries)を参照してください。

## メトリクスのフォローを解除する

1. もうフォローしないメトリクスを開きます。
2. \[フォロー中\] を選択します。メトリクス カードの \[その他のアクション\] メニュー (...) を選択し、\[フォローを解除する\] を選択することもできます。

メトリクスのフォローを解除すると、そのメトリクスは Tableau Pulse のホームページにもダイジェストにも表示されなくなります。ユーザー グループの一員としてメトリクスをフォローしている場合は、そのメトリクスのフォローを個別に解除することはできません。グループをフォロワー リストから削除する必要があります。詳細については、[フォロワーを削除する](#remove)を参照してください。

## フォロワーを追加する

他のユーザーやグループをフォロワーとしてメトリクスに追加できます。

1. フォロワーを追加したいメトリクスを開きます。
2. \[フォロワー\] ボタンを選択します。
3. 検索ボックスに、追加したいユーザーまたはグループの名前を入力します。
4. \[追加\] を選択します。

ユーザーをグループの一員としてメトリクスに追加すると、ユーザーは自分自身を個別に削除できなくなります。ユーザーがフォローするメトリクスを自分で制御できるようにしたい場合は、ユーザーを個人として追加します。

## フォロワーを削除する

1. フォロワーを削除したいメトリクスを開きます。
2. \[フォロワー\] ボタンを選択します。
3. フォロワーの名前の横にある \[削除\] を選択します。

フォロワーはメトリクスから削除されても通知されないため、フォロワーのグループは慎重に削除してください。グループ内のユーザーが Tableau Pulse から必要以上に多くのダイジェストを受け取っている場合は、設定を調整することで、特定のチャネルのダイジェストをオフにしたり、ダイジェストの配信頻度を減らしたりできます。ユーザーは個々のメトリクスのアラートをオフにすることもできます。詳細については、[Tableau Pulse ダイジェストを管理する](https://help.tableau.com/current/online/ja-jp/pulse_explore_metrics.htm#manage-digest)および[メトリクスのアラートをオフにする](https://help.tableau.com/current/online/ja-jp/pulse_alerts.htm#turn-off)を参照してください。