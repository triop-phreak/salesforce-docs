---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2369671b3657f360b764be0f9c823233f27f2ed292a2ccdfcc9a40b27c49afa9
title: 데이터 원본 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2450b86de32c8ac3c13a0a93a8a2ea0b3391c147f2293fd2a8c162d4de04cc0d
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 새로 고침

수정된 데이터 원본에 연결한 경우 데이터 메뉴에서 데이터 원본을 선택한 다음 새로 고침을 선택하여 Tableau Desktop에 변경 내용을 즉시 업데이트할 수 있습니다.

모든 연결이 동일한 방식으로 작동하는 것은 아닙니다. 기본 연결 유형은 라이브 연결, 추출 및 게시된 데이터 원본의 세 가지입니다. 연결 유형은 데이터 패널에서 데이터 원본 옆에 있는 아이콘으로 표시됩니다.

### 라이브 연결

![데이터 원본 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Menu_Ds.png)

라이브 연결은 데이터베이스에 쿼리를 보내고 결과에 따라 뷰를 업데이트합니다. 하지만 쿼리되는 특정 필드는 연결을 처음 만들 때 정의됩니다. 데이터 원본을 새로 고치면 새 필드나 변경된 필드가 업데이트됩니다. 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/basicconnectoverview.htm)을 참조하십시오.

### 추출

![데이터 원본 추출 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Menu_Ds_Extract.png)

추출을 새로 고치면 추출이 생성된 데이터 원본을 쿼리하여 추출을 다시 작성합니다. 추출의 크기에 따라, 이 프로세스에 다소 시간이 걸릴 수 있습니다.

자세한 내용은 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_data.htm)을 참조하십시오.

### 게시된 데이터 원본

![Tableau Cloud 스파클입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Online_Tableau_Sparkle.png)

게시된 데이터 원본에 연결된 경우 데이터 원본은 라이브 연결이거나 추출일 수 있습니다. 데이터 원본 탭을 선택하면 게시된 데이터 원본이 라이브 연결인지, 아니면 추출인지가 표시됩니다. 데이터 원본이 추출인 경우 추출의 모든 새로 고침은 Tableau Server에서 관리되며 서버에서만 새로 고칠 수 있습니다.

자세한 내용은 [게시된 데이터 원본을 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm)을 참조하십시오.

## 기초 데이터 변경 사항

Tableau 워크시트에 사용된 필드를 데이터 원본의 기초 데이터에서 제거한 다음 데이터 원본을 새로 고치면 필드가 뷰에서 제거됨을 나타내는 경고 메시지가 표시되고 누락된 필드 때문에 워크시트가 올바르게 표시되지 않습니다.

새 필드/행 추가, 데이터 값/필드명 변경, 데이터 삭제 등과 같이 기초 데이터가 변경된 경우 Tableau에서 다음 번에 데이터 원본에 연결할 때 변경 사항이 반영됩니다. 그러나 Tableau Desktop은 데이터를 쿼리만 하고 가져오지 않기 때문에, 먼저 기초 데이터에 저장되었던 변경 내용이 제공되므로 연결을 끊지 않고 Tableau를 즉시 업데이트하여 데이터 수정 내용을 반영할 수 있습니다.

**웹 작성에 대한 참고 사항(Tableau Cloud 및 Tableau Server):** Tableau Cloud 또는 Tableau Server에서 게시된 **플랫 파일**(Excel 또는 텍스트)에 직접 연결하는 경우 해당 데이터는 수정된 경우에도 새로 고쳐지지 않습니다. 데이터가 **온프레미스 서버**에 있으며 Tableau Desktop을 통해 웹에 게시된 경우 추출로 렌더링되며 새로 고쳐지지 않습니다. Tableau Desktop을 통해 게시된 데이터를 웹에서 최신 상태로 유지해야 한다면 Tableau Bridge를 사용할 수 있습니다. 이러한 요구 사항에 대해 자세히 알아보려면 [데이터를 최신으로 유지](https://help.tableau.com/current/online/ko-kr/to_keep_data_fresh.htm) 및 [Bridge를 사용하여 데이터를 최신 상태로 유지](https://help.tableau.com/current/pro/desktop/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.