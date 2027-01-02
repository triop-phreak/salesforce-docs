---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a28f734ed68b7584c4d58e369bb2a0319505138c02c92558b9fd0fdcfbc6028f
title: 새로 고침 실패 알림 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_refresh_enable_emails.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_refresh_enable_emails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72ec85fbd715abdb039cc3dd04cc08f066b48ede5f2282d6b579e1f76a8df80a
description: Enable refresh failure notification emails for content owners.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출 새로 고침 실패 시 소유자에게 알림

예약된 추출 새로 고침은 다양한 이유로 완료되지 못할 수 있습니다. 여기에는 내장된 자격 증명 또는 파일 경로가 최신이 아닌 경우가 포함됩니다. Tableau Cloud에서 직접 실행되는 예약된 새로 고침의 경우 새로 고침이 5번 연속으로 실패하면 사이트 관리자 또는 데이터 원본 소유자가 원인을 해결하는 조치를 취할 때까지 Tableau Cloud에서 일정이 일시 중단됩니다.

사이트 관리자는 예약된 추출 새로 고침이 성공적으로 완료되지 않을 경우 Tableau Cloud에서 데이터 원본 소유자에게 이메일을 전송하도록 설정할 수 있습니다. 그러면 데이터 원본 소유자는 자신의 계정 설정에서 개별적으로 선택을 취소할 수 있습니다.

이메일에는 다음과 같은 정보가 포함됩니다.

- 추출 또는 통합 문서 이름.
- 마지막으로 성공한 새로 고침의 날짜 및 시간. 또는 마지막 새로 고침이 14일 이전인 경우 이메일에"최근 _N_일 내에 없음” 메시지가 표시됨.
- 새로 고침이 연속으로 실패한 횟수입니다.
- 내장된 자격 증명 또는 파일 경로 업데이트 등 실패 원인에 대해 제안된 해결 조치와 조치를 취할 수 있는 Tableau Cloud 링크.

Tableau Bridge에 의해 새로 고쳐진 데이터 원본에 대한 이메일을 수신하는 경우 몇 가지 차이점이 있습니다. 자세한 내용은 이 항목의 후반부에 나오는 [Tableau Bridge 새로 고침의 차이점](#sync)을 참조하십시오.

## 새로 고침 실패 이메일 사용

사이트 관리자는 아래 절차에 따라 사이트의 새로 고침 실패 이메일의 사용 여부를 설정할 수 있습니다.

1. Tableau Cloud에 사이트 관리자로 로그인하고 설정을 클릭합니다.
2. 알림 관리에서 모든 사이트 사용자에 대한 알림을 허용하거나 사용하지 않도록 설정하려면 확인란을 선택하거나 선택을 취소합니다.

새로 고침 실패 이메일을 사용하도록 설정한 경우, 개별 사용자는 개별 계정 설정에서 새로 고침 실패 이메일을 수신하지 않도록 선택할 수 있습니다.

## 다른 사람이 소유한 콘텐츠에 대한 새로 고침 실패 이메일

**참고:** Bridge에서 만들거나 새로 고친 게시된 데이터 원본에는 이 옵션을 사용할 수 없습니다.

기본적으로 추출을 새로 고치는 데 문제가 있는 경우 콘텐츠 소유자만 알림을 받습니다. 하지만 다른 사용자도 필요한 경우 추출 새로 고침 실패 시 알림을 받도록 선택할 수 있습니다.

다른 사용자가 추출 실패 시 이메일 알림을 받으려면 추출 대시보드에서 상황에 맞는 메뉴(**...**)를 열고 추출 실패 알림을 선택한 다음, **예**를 선택하여 알림을 받거나 **아니요**를 선택하여 알림을 중지합니다.

![추출 실패 알림이 포함된 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/extract_failure_notify_menu.png "상황에 맞는 메뉴")

**참고**: 현재 사용자가 추출의 소유자인 경우 상황에 맞는 메뉴를 사용하여 실패 알림을 켜거나 끄는 기능을 사용할 수 없습니다.

## Tableau Bridge 새로 고침의 차이점

Tableau Bridge를 통해 새로 고쳐지는 데이터 원본의 경우 알림이 달라집니다. 자세한 내용은 [Tableau Bridge에 대한 알림 관리](https://help.tableau.com/current/online/ko-kr/to_bridge_alerts.htm)를 참조하십시오.