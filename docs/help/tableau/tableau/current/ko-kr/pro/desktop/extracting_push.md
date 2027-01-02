---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a3b36e016e121172037d05585fef205a2343b2de4dc2816e39f2ad61640abba
title: Tableau Server에서 추출 항목 업데이트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5655a56777c21d17c2d5a3e74cb68e6c88503ad540e6d8792261503b56d92f57
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출을 사용하는 서버 데이터 원본 업데이트

Tableau Server 또는 Tableau Cloud에 게시된 추출 데이터 원본을 업데이트하는 다음과 같은 옵션이 있습니다.

- **옵션 1:** 데이터 원본 또는 데이터 원본에 연결된 통합 문서를 Tableau Server 또는 Tableau Cloud의 새로 고침 일정에 추가할 수 있습니다(클라우드 기반 데이터 원본만 해당).
- **옵션 2:** 데이터 원본을 Tableau Desktop에서 업데이트한 다음 다시 게시할 수 있습니다.
- **옵션 3:** 먼저 Tableau Desktop에서 추출 항목을 추가하거나 새로 고치지 않고 Tableau Desktop에서 Tableau Server 또는 Tableau Cloud의 데이터 원본을 추가하거나 새로 고칠 수 있습니다.

이 항목의 남은 부분에서는 옵션 3을 설명합니다.

## Tableau Desktop에서 Tableau Server 또는 Tableau Cloud 추출 업데이트

Tableau Server 또는 Tableau Cloud에서 추출 데이터 원본을 업데이트하기 전에 먼저 Tableau Desktop이 게시된 데이터 원본에 연결되어 있는지 확인하십시오. Tableau Desktop이 게시된 데이터 원본에 연결되어 있는지 확인하려면 데이터 패널의 데이터 원본 이름 옆에 Tableau Server 아이콘이 있는지 확인하면 됩니다.

![서버의 샘플 슈퍼스토어 데이터 원본입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/DataSourceOnServer.png)

게시된 데이터 원본을 업데이트하려면 다음을 수행합니다.

1. Tableau Desktop에서 데이터 패널의 데이터 원본을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)합니다.
2. Tableau 데이터 서버를 선택하고 다음 옵션 중 하나를 선택합니다.

- 서버 및 사이트 경로 편집
    
    Tableau Server 또는 Tableau Cloud에서 데이터 원본 위치를 변경한 경우 이 옵션을 선택하여 Tableau Desktop에 올바른 새 위치를 지정합니다.
- 원본에서 새로 고침
    
    원래 데이터를 사용하여 전체 또는 증분 추출 항목을 새로 고칩니다.
    
    이 명령은 원래 데이터에 대한 연결을 포함하는 추출 항목에만 사용할 수 있습니다. 추출 파일(.hyper)에 직접 연결한 다음 해당 파일을 게시한 경우 원래 데이터에 대한 연결이 포함되지 않기 때문에 이 옵션을 사용할 수 없습니다.
- 데이터 원본에서 추가
    
    다른 열려 있는(그리고 호환되는) 데이터 원본에서 추출을 업데이트합니다. 추출 파일(.hyper)에 직접 연결한 다음 해당 파일을 게시한 경우 원래 데이터에 대한 연결이 포함되지 않기 때문에 이 옵션을 사용할 수 없습니다.

**참고:** Tableau 데이터 서버 옵션이 표시되지만 하위 메뉴에서 명령을 사용할 수 없는 경우에는 데이터 원본이 서버에 있지만 추출 항목이 아닌 경우입니다.

명령줄 유틸리티를 사용하여 Tableau Server에서 추출 항목을 업데이트할 수도 있습니다. 자세한 내용은 [Tableau 데이터 추출 명령줄 유틸리티](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_TDE.htm)를 참조하십시오.