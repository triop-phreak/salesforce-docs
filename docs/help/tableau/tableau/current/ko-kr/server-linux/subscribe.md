---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4faaebcf434dd0003dd5d6d81718a7af74d7f85a51c64b110e88f1e27e8e8a9
title: 구독을 위한 사이트 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/subscribe.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/subscribe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae9b75c6f2d96bccaa14b7664492ffc22ace77db32ee486d0c79f8b67335592f
description: Set up a Tableau Server site for view and workbook subscriptions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 구독을 위한 사이트 설정

사용자가 통합 문서 또는 뷰를 구독하면 예약된 일정에 따라 사용자에게 이메일로 뷰의 스냅샷이 전송되므로 Tableau Server에 로그인할 필요 없이 최신 업데이트를 확인할 수 있습니다. 관리자, 적절한 사이트 역할이 있는 프로젝트 리더 및 콘텐츠 소유자는 다른 사용자가 통합 문서 및 뷰를 구독하도록 설정하는 옵션을 사용할 수 있습니다. 자세한 내용은 [뷰 구독](https://help.tableau.com/current/pro/desktop/ko-kr/subscribe_user.htm)을 참조하십시오.

**참고:** 구독을 만들고 수신하려면 사용자가 관련 데이터베이스 및 뷰에 액세스할 수 있어야 합니다. 자세한 내용은 [이 요구 사항 목록](https://help.tableau.com/current/server-linux/ko-kr/subscribe_alert_access.htm)을 참조하십시오.

Windows에서 Tableau Server를 사용하려고 하십니까? [구독을 위한 서버 설정](https://help.tableau.com/current/server/ko-kr/subscribe.htm "새 브라우저 탭에서 항목이 열림")을 참조하십시오.

## 필수 요건: 구독 이메일을 보내도록 서버 구성

사이트에서 구독을 사용하도록 설정하려면 먼저 서버에서 구독을 사용하도록 설정하는 단계를 완료해야 합니다. 다음 항목의 단계에 따라 서버에서 구독을 구성하십시오.

1. [SMTP 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_smtp.htm)
2. [서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm)

## 구독 사용

SMTP 및 서버 이벤트 알림을 구성한 후 구독을 사용하도록 설정할 수 있습니다.

구독을 사용하도록 설정하려면

1. Tableau Server에 서버 관리자로 로그인합니다.
2. 구독을 구성하려는 사이트의 설정 페이지에서 일반 탭으로 이동합니다.
    
    - 단일 사이트인 경우 측면 탐색에서 설정 및 일반을 차례로 클릭합니다.
    - 여러 사이트가 있는 경우 구성하려는 사이트를 선택하고 설정 및 일반을 차례로 클릭합니다.
3. 구독으로 스크롤하고 사용자의 구독 옵션을 선택합니다.
    
    **참고:** 구독 옵션은 TSM 관리자가 서버 전체 구성 옵션 사용자가 구독하는 뷰에 대한 이메일을 받을 수 있도록 허용을 사용하도록 설정한 후에만 표시됩니다. 자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm)을 참조하십시오.
    
    1. 사용자가 통합 문서 및 뷰를 구독할 수 있습니다를 선택합니다.
    2. (선택 사항) 콘텐츠 소유자가 다른 사용자에게 자신의 콘텐츠를 구독하도록 설정할 수 있게 하려면 콘텐츠 소유자가 다른 사용자를 구독하도록 허용을 선택합니다.
    3. (선택 사항) 사용자가 구독에 첨부 파일을 포함할 수 있도록 허용하려면 사용자가 구독한 통합 문서 및 뷰에 첨부 파일을 추가할 수 있습니다를 선택합니다. 이 옵션은 TSM 관리자가 TSM에서 첨부 파일을 사용하도록 설정하지 않으면 사용할 수 없습니다. 자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm)을 참조하십시오.
4. (선택 사항) 이메일 설정까지 스크롤합니다.
    
    1. 이메일 메시지에서 "보낸 사람" 주소로 표시될 이메일 보내는 사람 주소를 입력합니다.
    2. 이메일 메시지의 이메일 바닥글을 입력합니다.
        
        사이트의 "보낸 사람" 주소 및 메시지 바닥글은 [데이터 기반 알림](https://help.tableau.com/current/server-linux/ko-kr/data_alerts_admin.htm)용 이메일에도 사용됩니다.
5. (선택 사항) 뷰 및 통합 문서 구독의 높은 표시 유형 데이터 레이블로 스크롤하여 뷰 및 통합 문서 구독 이메일에 높은 표시 유형 품질 경고와 높은 표시 유형 민감도 레이블 포함을 선택합니다. (이전 버전의 경우 데이터 품질 경고 구독으로 스크롤하고 구독 이메일에 데이터 품질 경고 포함을 선택합니다.)
    
    **참고:** 구독 이메일의 데이터 품질 경고는 Tableau Catalog를 사용하도록 설정한 경우에만 표시됩니다. 자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_enable.htm)을 참조하십시오.
6. 저장을 클릭합니다.

사용자가 사용할 수 있도록 구독 일정을 지정하려면 [일정 만들기 또는 수정](https://help.tableau.com/current/server-linux/ko-kr/schedule_manage_create.htm)을 참조하십시오.

## 사이트에서 구독 테스트

1. [뷰를 구독합니다](https://help.tableau.com/current/pro/desktop/ko-kr/subscribe_user.htm).
2. 테스트할 구독이 있는 사이트의 측면 탐색에서 일정을 클릭합니다.
3. 구독에 대해 선택한 일정을 선택한 다음 동작 > 지금 실행을 클릭합니다.
    
    뷰의 스냅샷이 10분 이내에 이메일로 전달되어야 합니다. 문제가 발생한 경우 [구독 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/subscribe_trouble.htm)을 참조하십시오.
    
    ![사용자가 구독한 Tableau 비주얼리제이션이 포함된 이메일입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/subscribe_content_4.png)

## 모든 사용자 구독 관리

1. 측면 탐색에서 작업을 클릭한 다음 구독을 클릭합니다.
    
    현재 사이트의 모든 사용자 구독이 나타나며, 여기에는 구독자 이름, 뷰 이름 및 전송 일정 같은 정보가 포함됩니다.
2. 업데이트할 모든 구독을 선택합니다. 동작 메뉴에서 일정 변경, 제목 변경, 비어 있는 뷰 모드 변경 또는 구독 취소를 선택합니다.
    
    (비어 있는 뷰 옵션은 뷰에 데이터가 존재하는 경우에만 구독 이메일을 보냅니다. 따라서 우선 순위가 높은 알림인 경우 구독을 선택하는 것이 좋습니다.)

## 일시 중단된 구독

기본적으로 구독은 5번 연속으로 구독이 실패한 후 일시 중단되며 이 경우 구독 이메일이 전송되지 않습니다. 구독이 일시 중단되기 전의 구독 실패에 대한 임계값 수를 변경하려면 tsm configuration set 옵션인 backgrounder.subscription\_failure\_threshold\_for\_run\_prevention을 사용합니다. 이 옵션은 구독을 일시 중단하는 데 필요한 연속 구독 실패 횟수에 대한 임계값을 설정합니다. 이 설정은 서버 전체 설정입니다.

구독이 일시 중단되기 전의 구독 실패 임계값 수는 서버 관리자만 구성할 수 있습니다.

서버 관리자는 구독이 일시 중단된 경우 이메일 알림을 수신하도록 선택할 수 있습니다. 이 작업은 **내 계정 설정 -> 구독 알림**으로 이동하여 수행할 수 있습니다. 이 설정은 사이트 수준이므로 사이트에 대해 개별적으로 구성해야 합니다.

### 일시 중단된 구독 다시 시작

구독이 5회 이상 실패하면 구독이 일시 중단되었다는 내용의 알림 이메일이 전송됩니다. 구독 소유자 또는 관리자는 몇 가지 방법을 사용하여 일시 중단된 구독을 다시 시작할 수 있습니다.

- Tableau 웹 페이지에서 **내 콘텐츠** 영역의 마지막 업데이트 열에 구독이 일시 중단되었음을 나타내는 아이콘이 나타납니다. **... > 구독 다시 시작**을 선택하여 다시 시작합니다.
- 영향을 받는 통합 문서에서 **구독** 탭의 마지막 업데이트 열에 구독이 일시 중단되었음을 나타내는 아이콘이 나타납니다. **... > 구독 다시 시작**을 선택하여 다시 시작합니다.
- **작업** 아래에서 **구독** 탭의 마지막 업데이트 열에 구독이 일시 중단되었음을 나타내는 아이콘이 나타납니다. **... > 구독 다시 시작**을 선택하여 다시 시작합니다(서버 관리자 전용).

구독이 다시 시작되면 알림 실패 수가 0으로 돌아갑니다. 구독은 예정된 다음 평가 시간에 다시 평가됩니다.

## 참고 항목

Tableau Desktop 및 웹 작성 도움말의 [뷰 구독](https://help.tableau.com/current/pro/desktop/ko-kr/subscribe_user.htm)을 참조하십시오.

전체 프로젝트 리더 기능을 허용하는 사이트 역할에 대해 알아보려면 [프로젝트 수준 관리](https://help.tableau.com/current/server-linux/ko-kr/projects.htm#project-admin)를 참조하십시오.