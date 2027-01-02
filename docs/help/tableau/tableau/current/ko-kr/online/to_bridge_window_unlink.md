---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0817cd957201e56980bca65e2f4c06b80b03042c2ac696e014f5d9fff7a0d060
title: Windows 클라이언트를 통한 데이터 새로 고침 중지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_window_unlink.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_window_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6f9635f6cf0b1b8c4c2b7ff283cdac366257f606d9846e1c194021416f111ab
description: Stop refreshing data through the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Windows 클라이언트를 통한 데이터 새로 고침 중지

이 항목에서는 Bridge 일정을 실행할 때 데이터 원본 소유자가 Tableau Bridge Windows 클라이언트를 통해 데이터 새로 고침을 중지할 수 있는 방법을 설명합니다.

## 데이터 원본 제거

Bridge(레거시) 일정을 사용하는 데이터 원본을 새로 고치는 클라이언트를 중지할 수 있는 한 가지 방법은 클라이언트에서 데이터 원본을 제거하는 것입니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 데이터 원본 이름을 마우스오버하고 데이터 원본 이름 옆에 있는 제거 아이콘을 클릭합니다.

## Bridge 사용을 일시적 또는 영구적으로 중지

- 클라이언트 사용을 중지하고 클라이언트에서 수행된 데이터 원본에 대한 업데이트를 일시적으로 중단하려면 시스템 트레이에서 클라이언트를 열고 오른쪽 위에 있는 설정 메뉴에서 끝내기를 선택합니다.
    
    끝내는 경우 데이터 원본 및 연결 설정은 그대로 유지됩니다.
- 클라이언트를 중지하고 클라이언트가 Tableau Cloud에 연결하는 데이터 원본을 영구적으로 제거하려면 시스템 트레이에서 Bridge 아이콘을 마우스 오른쪽 단추로 클릭하고 연결 해제를 선택합니다.
    
    ![연결 해제를 선택하여 모든 데이터 정보를 제거하고 새로 고침을 Tableau Cloud로 보내지 않음](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_unlink.png)
    
    클라이언트를 연결 해제하면 저장된 데이터베이스 자격 증명 및 Tableau Cloud 계정 자격 증명을 비롯한 모든 연결 정보가 클라이언트에서 제거됩니다.

### 끝내기 및 연결 해제의 효과

클라이언트를 끝내고 클라이언트가 일시적으로 중지된 동안 다음 새로 고침이 실행되는 경우 Tableau Cloud에서 데이터 원본 소유자에게 알림이 표시되며 이메일 알림이 전송됩니다.

클라이언트를 연결 해제하는 경우 해당 클라이언트가 실행하는 Bridge(레거시) 일정을 삭제하는 것이 좋습니다. 자세한 내용은 아래에서 [클라이언트를 연결 해제한 후 Bridge(레거시) 일정 삭제](#Delete)를 참조하십시오.

### 클라이언트를 연결 해제한 후 Bridge(레거시) 일정 삭제

클라이언트를 연결 해제하는 경우 해당 클라이언트가 실행하는 Bridge(레거시) 새로 고침 일정도 삭제해야 합니다. 일정이 삭제되지 않은 경우 새로 고침은 예약된 대로 실행되려고 합니다. 이와 같은 경우 새로 고침 실패 알림을 받을 수 있습니다.

1. Tableau Cloud에 로그인하고 데이터 원본으로 이동합니다.
2. 데이터 원본 페이지에서 **추출 새로 고침** 탭을 클릭합니다.
3. 일정 옆에 있는 확인란을 선택하고 동작 > 삭제를 선택합니다.

## 사이트에서 클라이언트를 영구적 제거

사이트에서 클라이언트를 영구적으로 제거할 수 있으며, 이렇게 하면 Bridge(레거시) 일정을 설정할 때 해당 클라이언트가 더 이상 표시되지 않습니다.

1. Tableau Cloud에 로그인하고 계정 설정 페이지로 이동합니다.
2. 연결된 클라이언트에서 사이트에서 영구적으로 제거할 클라이언트 옆에 있는 삭제를 클릭합니다.