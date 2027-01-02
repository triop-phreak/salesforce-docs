---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8c26ccbd5e8ccc60ab6f1e99f36e241249037bf32a9abbf1903e3b3d0fa0567
title: 통합 문서 자동 저장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/autosave.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/autosave.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5db9ff66617168b8dd86a588d2e83fdb0b47ba877c6bfaf3d7f04a17d1a66212
description: Understand how Autosave preserves edits to a private draft workbook as you work in Tableau Cloud.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서 자동 저장

Tableau Cloud에서 자동 저장은 신규 또는 기존 통합 문서 작업 중에 편집 내용을 저장합니다.

## 자동 저장의 작동 방식

새 통합 문서나 기존 통합 문서를 변경하기 시작하자마자 통합 문서의 비공개 초안 버전에 대한 변경 내용이 자동 저장되기 시작합니다. 다른 사용자와 변경 내용을 공유할 준비가 되면 게시를 사용하여 마지막으로 게시된 수정 버전을 초안으로 바꿉니다.

**참고:** 자동 저장이 모든 유형의 변경 내용을 자동으로 저장하는 것은 아닙니다. 예를 들어 특정 자산 유형은 자동으로 저장되지 않습니다. 이 경우 통합 문서 게시를 통해 편집 내용을 저장해야 한다는 내용의 알림이 표시됩니다.

### 통합 문서 파일 크기

자동 저장은 크기가 5MB 미만인 통합 문서에 사용할 수 있습니다. 더 큰 통합 문서 파일에 대한 변경 내용은 게시를 통해 수동으로 저장해야 합니다.

### 여러 명의 사용자가 동일한 통합 문서를 편집하는 경우에는 어떻게 됩니까?

2명 이상의 사용자가 동일한 통합 문서에서 작업하는 경우 각 사용자의 편집은 자체 비공개 초안에 연결되고 저장됩니다. 통합 문서 편집을 시작할 때 작업 중인 버전에 다른 사용자의 게시된 수정 버전이 있으면 알림이 표시됩니다. 그러면 초안을 취소하고 현재 수정 버전을 편집하거나 자체 비공개 초안의 편집을 다시 시작할지를 선택할 수 있습니다.

> [!WARNING]
> 
> **경고:** 자체 비공개 초안의 편집을 시작한 후에 다른 사용자가 수정 버전을 게시하면 알림이 표시되지 않습니다. 버전을 게시하기 전에 다른 사용자가 초안을 게시하면 이 변경 내용이 초안을 덮어씁니다.

통합 문서의 변경 내역을 확인하여 통합 문서가 마지막으로 게시된 시기를 볼 수 있습니다. 변경 내역에서 수정 버전을 미리 보거나 이전 버전을 복원할 수 있습니다. 자세한 내용은 [콘텐츠 수정 버전 작업](https://help.tableau.com/current/pro/desktop/ko-kr/qs_revision_history.htm)을 참조하십시오.

초안을 취소하고 현재 수정 버전을 편집하기로 선택하면 업로드된 초안 및 연결된 자산 파일이 삭제됩니다. 비공개 초안의 자산과 편집 내용을 유지하려면 다른 사용자의 편집을 자체 비공개 초안에 수동으로 포함합니다. 그런 다음 두 집합의 변경 내용이 포함된 통합 문서를 게시하면 됩니다.

### 사용 권한 요구 사항

자동 저장은 통합 문서 수준에서 웹 편집 기능이 있는 Creator와 Explorer(게시 가능)가 사용할 수 있습니다. 사용자에게 뷰 수준에서만 웹 편집 기능이 있는 경우 자동 저장이 설정되지 않습니다.