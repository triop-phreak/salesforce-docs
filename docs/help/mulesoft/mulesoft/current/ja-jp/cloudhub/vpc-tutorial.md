---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8e98efa6f30d96a564224e9e75c1c6b41547817954e03d15c69bcf52da56e5a9
title: Runtime Manager を使用した VPC の作成と更新
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub/vpc-tutorial.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub/vpc-tutorial
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2462b4852a4aede737ff2368d1b8ea12e640aa02b776237839cf74c1bf048210
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
# Runtime Manager を使用した VPC の作成と更新

Anypoint VPC を作成する前に、組織には次が必要です。

- Anypoint VPC の購入
- Anypoint VPC を作成および管理するために必要なアカウントの権限

## [](#anypoint-vpn-を作成する)Anypoint VPN を作成する

1. **Organization Administrators (組織のシステム管理者)**​ ロールを持つユーザーとして Anypoint Platform アカウントにサインインします。
2. **\[Management Center\]**​ で、​**\[Runtime Manager\]**​ をクリックします。
3. 左ナビゲーションで、​**\[VPCs\]**​ をクリックします。
4. **\[Create VPC (VPC を作成)\]**​ をクリックし、次の情報を入力して Anypoint VPC を定義および設定します。
    
    - **Name (名前)**​: Anypoint VPC を識別する名前。  
        名前は次の条件を満たす必要があります。
        
        - 組織内で一意
        - 3 ～ 42 文字
        - 小文字、数字、ダッシュのみを含む
            
            <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">VPC の作成後は名前を変更することはできません。名前を変更するには、VPC を削除して作成し直してください。</td></tr></tbody></table>
    - **Region (リージョン)**​: Anypoint VPC がバインドされるリージョン。
        
        <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>すべての Anypoint VPC は CloudHub リージョンに関連付けられている必要があります。</p>
</div>
</td>
</tr>
</tbody></table>
    - **CIDR Block (CIDR ブロック)**​: クラスレスドメイン間ルーティング (​**CIDR**​) 表記の Anypoint VPC のサイズ。  
        たとえば、10.111.0.0/24 に設定すると、Anypoint VPC には 10.111.0.0 ～ 10.111.0.255 の 256 個の IP アドレスが付与されます。  
        理想的なのは、Anypoint VPC 用に選択する CIDR ブロックがプライベート IP 空間から取得されることで、他の Anypoint VPC の CIDR ブロックや企業ネットワーク内で使用されている他の CIDR ブロックと重複しないようにします。
        
        <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-caution" title="Caution"></i>
</td>
<td class="content">
<div class="paragraph">
<p>この設定は、Anypoint VPC の最初の作成時のみ可能です。Anypoint VPC インスタンスが作成されたら、サイズの変更や選択した CIDR ブロックの編集はできません。<br>
このパラメーターを設定する前に、ニーズを満たす Anypoint VPC のサイズを適切に指定する方法をよく理解してください。これを設定する方法がわからない場合は、​<a href="https://docs.mulesoft.com/jp/cloudhub/vpc-provisioning-concept#faq-how-to-size-my-vpc" class="xref page">Anypoint VPC のサイズ指定</a>​ガイドに従ってください。</p>
</div>
</td>
</tr>
</tbody></table>
    - **Environments (環境)**​: (省略可能) Anypoint VPC をバインドする環境を選択します。  
        環境を選択しないと、選択されたリージョンにデプロイされたすべてのアプリケーションがこの Anypoint VPC に関連付けられます。
        
        Anypoint VPC を設計環境に関連付けないでください。Runtime Manager ではなく Design Center でのみアプリケーションを設計環境にデプロイできます。
        
        <table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Anypoint コントロールプレーン間での異なる時間設定によってレート制限エラーが発生するのを防ぐために、サービス間にはキャッシュ期間があります。 アクセス管理で環境を作成し、Runtime Manager ですぐにそれを使用して VPC を編集しようとすると、新しく作成された環境が VPC の ​<strong>[Environments (環境)]</strong>​ ドロップダウンに表示されるまでに遅延があることがあります。</td></tr></tbody></table>
    - **Set as default VPC (デフォルトの VPC として設定)**​: Anypoint VPC を、設定したリージョンのデフォルトに設定する場合はこのオプションを選択します。  
        これは、Anypoint VPC に関連付けられないこのリージョン内のすべての環境が、この Anpypoint VPC にデフォルトで関連付けられることを意味します。
    - **Business Groups (ビジネスグループ)**​: (省略可能) Anypoint VPC をビジネスグループにバインドします。  
        ビジネスグループを選択しない場合、Anypoint VPC はメイン組織に関連付けられます。これは Anypoint VPC 管理設定で後で変更できます。
        
        ![create vpc](/mulesoft/current/ja-jp/cloudhub/_images/create-vpc.png)
5. **\[Firewall Rules (ファイアウォールルール)\]**​ をクリックして項目を展開し、​[ファイアウォールルールを設定します](https://docs.mulesoft.com/jp/cloudhub/vpc-firewall-rules-concept)​。  
    デフォルトではすべてのインバウンドトラフィックがブロックされるので、ワーカーへのトラフィックを許可するにはファイアウォールルールを設定する必要があります。これらのルールは後で設定できます。  
    UI には最も一般的に使用されるファイアウォールルールの候補が事前入力されます。  
    次の例は、​`Anywhere`​ (任意の場所) からの ​`http.private.port`​ 種別のファイアウォールルールを示しています。ポート範囲は自動的に ​`8091`​ に設定されます。
    
    ![vpc and load balancer creation 97c25](/mulesoft/current/ja-jp/cloudhub/_images/vpc-and-load-balancer-creation-97c25.png)
    
    つまり、ポート ​`8091`​ 経由の接続のみが Anypoint VPC 内部の許可リストに登録され、ワーカーはポート ​`8091`​ 経由のすべてのインターフェースをリスンします。  
    このファイアウォールルールを設定すると、デフォルトの設定を使用して​[専用ロードバランサー](https://docs.mulesoft.com/jp/cloudhub/cloudhub-dedicated-load-balancer)​がワーカーと通信することが許可されます。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>さらに、ロードバランサーから適切に要求を受信するには、Anypoint VPC にデプロイされたすべてのアプリケーションがポート ​<code>8091</code>​ をリスンしている必要があります。</p>
</div>
</td>
</tr>
</tbody></table>
6. 必要に応じて ​**\[Internal DNS (内部 DNS)\]**​ オプションをクリックして、プライベートホスト名を解決するよう​[内部 DNS サーバーをセットアップ](https://docs.mulesoft.com/jp/cloudhub/resolve-private-domains-vpc-task)​することができます。
    
    ![vpc tutorial 31341](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-31341.png)
    
    これは、Anypoint VPC を最初に作成するときに行うか、後で内部 DNS を設定することができます。
7. **\[Create VPC (VPN を作成)\]**​ をクリックします。

## [](#anypoint-vpc-に接続する)Anypoint VPC に接続する

設定のステップは、選択した ​[VPC 接続方法](https://docs.mulesoft.com/jp/cloudhub/virtual-private-cloud#vpc-connectivity-methods-concept)​によって異なります。​[「ネットワークとの Anypoint VPC 接続の申請」](https://docs.mulesoft.com/jp/cloudhub/to-request-vpc-connectivity)​の指示に従ってください。

## [](#既存の-anypoint-vpc-の更新)既存の Anypoint VPC の更新

![vpc tutorial c5a66](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-c5a66.png)

1. UI で既存の Anypoint VPC のリストから目的の Anypoint VPC を見つけ、選択します。
2. 次を更新できます。
    
    1. **Environments (環境)**​  
        ドロップダウンメニューから特定の環境を 1 つ以上選択できます。
        
        ![vpc tutorial 6dea0](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-6dea0.png)
    2. **Business Groups (ビジネスグループ)**​  
        ドロップダウンメニューから 1 つ以上のビジネスグループを選択できます。
        
        ![vpc tutorial 981cc](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-981cc.png)
    3. **Firewall Rules (ファイアウォールルール)**​  
        既存の​[ファイアウォールルール](https://docs.mulesoft.com/jp/cloudhub/vpc-firewall-rules-concept)​を編集するか、新しいルールを追加します。
        
        ![vpc tutorial fa890](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-fa890.png)
    4. **Internal DNS (内部 DNS)**​  
        既存の​[内部 DNS 設定](https://docs.mulesoft.com/jp/cloudhub/resolve-private-domains-vpc-task)​を編集するか、新しい設定を追加します。
        
        ![vpc tutorial 0b7b2](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-0b7b2.png)
        
        パブリック DNS IP アドレスを設定して ​`enter`​ キーを押すか、青のチェックマークをクリックします。  
        
        ![vpc tutorial df177](/mulesoft/current/ja-jp/cloudhub/_images/vpc-tutorial-df177.png)
        
        DNS サーバーを使用して解決する必要があるプライベートドメインを追加して ​`enter`​ キーを押すか、青のチェックマークをクリックします。
3. 変更が終了したら、​**\[Apply Changes (変更を適用)\]**​ をクリックします。

## [](#関連情報)関連情報

- [VPC ファイアウォールルール](https://docs.mulesoft.com/jp/cloudhub/vpc-firewall-rules-concept)
- [CloudHub ロードバランサー](https://docs.mulesoft.com/jp/cloudhub/dedicated-load-balancer-tutorial)
- [FAQ: 組織内のどこに Anypoint VPC を配置するか](https://docs.mulesoft.com/jp/cloudhub/vpc-provisioning-concept#faq-where-to-place-an-anypoint-vpc-inside-my-organization)
- [プライベートドメインの設定](https://docs.mulesoft.com/jp/cloudhub/resolve-private-domains-vpc-task)