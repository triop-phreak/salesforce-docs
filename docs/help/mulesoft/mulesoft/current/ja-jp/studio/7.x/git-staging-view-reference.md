---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 74a6ae2d4546189aba19c3c82cd08c3eb892c581a9322ed6a6e30c4f43e80a14
title: Git ステージングビューリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/git-staging-view-reference.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/git-staging-view-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 41be7436c593e3101adc7df469abf6410caed59776c38a775ef4b85b0314acb2
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# Git ステージングビューリファレンス

Git ステージングビューを使用すると、RAML と OAS 2.0 および 3.0 API 仕様をオフラインで編集して変更を Design Center にプッシュするようにバージョン管理システム (VCS) プロセスを制御できます。

## [](#unstaged-changes-ステージングされていない変更-セクション)\[Unstaged Changes (ステージングされていない変更)\] セクション

![unstaged changes section](/mulesoft/current/ja-jp/studio/7.x/_images/unstaged-changes-section.png)

<table>
<tbody><tr>
<td><i class="conum" data-value="1"></i><b>1</b></td>
<td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/add-unstage-icons.png" alt="add unstage icons"></span> ​<strong>Add selected files to the index (選択したファイルをインデックスに追加する)</strong>​<br>
選択したファイルをインデックスに追加してコミットします。</td>
</tr>
<tr>
<td><i class="conum" data-value="2"></i><b>2</b></td>
<td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/add-all-unstage-icons.png" alt="add all unstage icons"></span> ​<strong>Add all files including not selected ones to the index (未選択ファイルを含めたすべてのファイルをインデックスに追加する)</strong>​<br>
[Unstaged Changes (ステージングされていない変更)] セクションのすべての編集済みファイルをインデックスに追加してコミットします。</td>
</tr>
<tr>
<td><i class="conum" data-value="3"></i><b>3</b></td>
<td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/present-unstage-icons.png" alt="present unstage icons"></span> ​<strong>Presentation (プレゼンテーション)</strong>​<br>
未ステージングセクションとステージング済みセクションのビューを変更します。他には次のビューがあります。
<div class="ulist">
<ul>
<li>
<p>リストビュー。</p>
</li>
<li>
<p>ツリービュー。</p>
</li>
<li>
<p>コンパクトツリー。</p>
</li>
</ul>
</div></td>
</tr>
<tr>
<td><i class="conum" data-value="4"></i><b>4</b></td>
<td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/sort-by-state-unstage-icons.png" alt="sort by state unstage icons"></span> ​<strong>Sort by state (状態で並び替える)</strong>​<br>
未ステージングセクションのファイルを状態によって並び替えます。</td>
</tr>
</tbody></table>

![unstaged changes section right click](/mulesoft/current/ja-jp/studio/7.x/_images/unstaged-changes-section-right-click.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/open-working-tree-icon-unstage.png" alt="open working tree icon unstage"></span> ​<strong>Open Working Tree Version (ワーキングツリーバージョンを開く)</strong>​<br>ローカルで変更されている、選択したファイルを開きます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/compare-with-index-icon-unstage.png" alt="compare with index icon unstage"></span> ​<strong>Compare with Index (インデックスと比較する)</strong>​<br>変更内容を、選択したファイルのインデックスバージョンと比較します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/add-to-index-icon-unstage.png" alt="add to index icon unstage"></span> ​<strong>Add to Index (インデックスに追加する)</strong>​<br>選択したファイルをインデックスに追加してコミットします。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>HEAD の修正と置換する</strong>​<br>コミットされていないファイルへの変更を破棄します。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/assume-unchanged-icon-unstage.png" alt="assume unchanged icon unstage"></span> ​<strong>Assume Unchanged (未変更と想定する)</strong>​<br>選択したファイルを VCS 管理の対象から除外します。<br>このオプションは、ローカルで変更したものの、Design Center にはプッシュしないファイルを無視する場合に使用します。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/untrack-icon-unstage.png" alt="untrack icon unstage"></span> ​<strong>Untrack (追跡しない)</strong>​<br></td></tr></tbody></table>

## [](#staged-changes-ステージング済みの変更-セクション)\[Staged Changes (ステージング済みの変更)\] セクション

![staged changes section](/mulesoft/current/ja-jp/studio/7.x/_images/staged-changes-section.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/remove-stage-icons.png" alt="remove stage icons"></span> ​<strong>Remove selected files from the index (選択したファイルをインデックスから削除する)</strong>​<br>選択したファイルをインデックスから削除します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/remove-all-stage-icons.png" alt="remove all stage icons"></span> ​<strong>Remove all files including not selected ones from the index (未選択ファイルを含めたすべてのファイルをインデックスから削除する)</strong>​<br>ステージング済みセクションのすべてのファイルをインデックスから削除します。</td></tr></tbody></table>

![staged changes section right click](/mulesoft/current/ja-jp/studio/7.x/_images/staged-changes-section-right-click.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/open-working-tree-icon-stage.png" alt="open working tree icon stage"></span> ​<strong>Open working Tree Version (ワーキングツリーバージョンを開く)</strong>​<br>ローカルで変更したバージョンのファイルを開きます。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/compare-with-index-icon-stage.png" alt="compare with index icon stage"></span> ​<strong>Compare with Working Tree (ワーキングツリーと比較する)</strong>​<br>ステージング済みの変更を、ローカルコピーの変更と比較します。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/remove-from-index-icon-stage.png" alt="remove from index icon stage"></span> ​<strong>Remove from Index (インデックスから削除する)</strong>​<br>選択したファイルをインデックスから削除します。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><strong>HEAD の修正と置換する</strong>​<br>コミットされていないファイルへの変更を破棄します。</td></tr></tbody></table>

## [](#commit-message-コミットメッセージ-セクション)\[Commit Message (コミットメッセージ)\] セクション

![commit message section](/mulesoft/current/ja-jp/studio/7.x/_images/commit-message-section.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/amend-commit-message.png" alt="amend commit message"></span> ​<strong>Amend (Edit previous commit) (修正 (前回のコミットを編集する))</strong>​<br>前回のコミットのコミットメッセージを変更します。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/sign-off-by-commit-message.png" alt="sign off by commit message"></span> ​<strong>Add Signed-off-by (サインオフユーザー名を追加する)</strong>​<br></td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/sign-commit-commit-message.png" alt="sign commit commit message"></span> ​<strong>Sign Commit (コミットに署名する)</strong>​<br></td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td><span class="image"><img src="https://docs.mulesoft.com/jp/studio/7.x/_images/add-change-id-commit-message.png" alt="add change id commit message"></span> ​<strong>Add Change-ID (変更 ID を追加する)</strong>​<br></td></tr></tbody></table>