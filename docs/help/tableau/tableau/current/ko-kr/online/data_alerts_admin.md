---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afd3b46e1ac81a3a4111ca11565877ee40fb9ea06205d1787111a5bd64a5e355
title: 데이터 기반 알림 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/data_alerts_admin.md
canonical_url: https://help.tableau.com/current/online/ko-kr/data_alerts_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cc1cf4f34eeb9d3e04a8b7d3faec343d0bf74b4cc563dfe9a5482ec4f8d08b9
description: Set up, manage, and fix data-driven alerts on Tableau Cloud or Tableau Server as a site administrator.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 기반 알림 설정

데이터가 비즈니스의 중요한 임계값에 도달하면 데이터 기반 알림이 사용자가 지정한 주요 인물에게 이메일 알림을 자동으로 보냅니다. Tableau Cloud 관리자는 구독을 설정하는 방법과 유사한 방법으로 데이터 기반 알림을 설정합니다. 사용자가 이러한 알림을 만들고 관리하는 방법에 대한 자세한 내용은 Tableau 사용자 도움말에서 [데이터 기반 알림 보내기](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#data_alerts.htm)를 참조하십시오.

## 사이트의 모든 데이터 기반 알림 관리

1. 브라우저 창 맨 위에서 작업을 클릭한 다음 알림을 클릭합니다.
2. 업데이트할 모든 알림을 선택합니다.
3. 동작 메뉴에서 다음 작업 중 하나를 수행합니다.
    
    - 수신자로 자신을 추가하거나 제거합니다.
    - 알림을 편집하여 데이터 임계값, 배달 일정 및 전체 수신자 목록을 변경합니다.
    - 알림 소유권을 다른 사용자로 변경하거나 알림을 삭제합니다.

## 사이트에 대한 데이터 기반 알림 사용 안 함

데이터 기반 알림은 기본적으로 모든 사이트에서 지원되지만 관리자가 특정 사이트에 대해 이를 사용하지 않도록 설정할 수 있습니다.

1. 사이트를 보는 동안 왼쪽 탐색 패널에서 설정을 클릭합니다.
2. 데이터 기반 알림에서 사용자가 알림을 만들고 알림 이메일을 수신하도록 허용을 선택 취소합니다.
3. 저장을 클릭합니다.

## 데이터 기반 알림 일시 중단

### 일시 중단된 알림 다시 시작

알림이 충분히 여러 번 실패하면 알림이 일시 중단되었다는 알림 이메일을 받게 됩니다. 관리자 또는 알림 소유자가 일시 중단된 알림을 다시 시작할 수 있는 몇 가지 방법이 있습니다.

- Tableau 웹 페이지에서 작업 > 알림 영역의 마지막 확인 열에 알림이 일시 중단되었음을 나타내는 ![데이터 알림 일시 중단 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/suspend.jpg) 아이콘이 나타납니다. ... > 알림 다시 시작을 선택하여 알림을 다시 시작합니다.
- 알림 이메일에서 **알림 다시 시작**을 클릭하여 알림을 다시 시작합니다. 알림에서 알림을 다시 시작할 수 있거나, 뷰가 변경되어 알림을 삭제해야 한다는 것을 알 수 있습니다.
- 영향을 받은 뷰 또는 통합 문서의 알림 패널을 사용합니다. 뷰 또는 통합 문서에서 알림을 다시 시작하려면 **알림**을 선택하여 알림 패널을 엽니다. 일시 중단된 알림 옆에 아이콘이 나타납니다. 영향을 받은 알림에서 동작 > 알림 다시 시작을 선택하여 다시 시작합니다.

알림이 다시 작동하게 되면 알림 소유자가 이메일 알림을 받게 됩니다.

## 실패한 알림 식별 및 수정

관리자는 사용자가 인식할 수 없는 실패한 알림을 사전에 식별할 수 있습니다. 확인하려면

1. 사이트 메뉴에서 상태를 선택합니다.
2. 비추출에 대한 백그라운드 작업을 선택합니다.
3. 작업 드롭다운 메뉴에서 데이터 알림 조건이 참인지 확인을 선택합니다.
4. 오른쪽 끝에서 오류를 클릭하여 실패한 알림 목록을 표시합니다.
5. 빨간색 실패 아이콘을 마우스오버하여 알림 세부 정보가 포함된 도구 설명을 표시합니다.

알림 소유자를 확인하려면 리포지토리의 [data\_alerts 테이블](https://help.tableau.com/current/server/ko-kr/data_dictionary.htm#data_alerts_anchor)에서 알림 ID 번호를 Tableau Cloud찾습니다. (사이트의 [알림 관리](#Manage) 영역에서 번호 뒤에 나오는 알림 이름을 찾을 수도 있지만 서로 다른 여러 개의 알림이 동일한 이름을 사용할 수 있다는 것에 주의하십시오.)

**참고:** 알림이 열 번 실패하는 경우 알림 소유자에게 자동으로 알림이 전달됩니다. 관리자는 알림 소유자가 알림을 수신하는 시기를 사용자 지정할 수 있습니다.

![알림에 대한 정보와 데이터 알림 ID가 하이라이트된 데이터 알림 확인입니다.](/tableau/current/ko-kr/online/ko-kr/Img/alert_failure.png)

실패한 알림은 Tableau Cloud에서 콘텐츠가 변경되어 발생하는 경우가 많습니다. 다음과 같은 변경 사항이 발생하면 알림을 다시 만들도록 사용자를 교육하십시오.

- 통합 문서, 뷰 또는 데이터 필드가 제거되거나 이름이 바뀝니다.
- 통합 문서에 내장된 데이터베이스 자격 증명이 만료됩니다.
- 데이터 기반 알림에는 라이브 연결을 위한 내장된 자격 증명이 필요하며 OAuth 사용은 알림에서 현재 지원되지 않습니다.
- 데이터 원본에 액세스할 수 없게 됩니다.