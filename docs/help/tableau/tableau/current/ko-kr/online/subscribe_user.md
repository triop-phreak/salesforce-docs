---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbf08ca52265eb64c1a9f5a667e71b87412d8bfd6431cbe3328d2d185b87832f
title: 뷰 또는 통합 문서에 대한 구독 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/subscribe_user.md
canonical_url: https://help.tableau.com/current/online/ko-kr/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7aedf7084b3cef222b581bf8b8b74d023df771bc78041f96563580e9556b75e
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰 또는 통합 문서에 대한 구독 만들기

구독하면 Tableau Cloud에 로그인할 필요 없이 정기적으로 뷰 또는 통합 문서의 이미지 또는 PDF 스냅샷을 이메일로 받을 수 있습니다.

**참고**: Tableau Catalog가 사이트에 대해 설정된 경우 관리자는 구독 이메일에 관련 업스트림 데이터 품질 경고를 포함할지 여부를 결정할 수 있습니다. Tableau Catalog는 Data Management 제공의 일부로 사용할 수 있습니다. 자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

## Tableau Cloud SMTP 주소

구독 이메일이 성공적으로 전달되도록 하려면 회사의 보안 소프트웨어와 정책이 `@cloudmail.tableau.com` 및 IP 주소 54.240.86.205, 54.240.86.204, 54.240.119.142 및 54.240.119.141의 이메일을 허용해야 합니다. 구독을 전달할 수 없는 경우 받는 사람이 일시적으로 차단될 수 있습니다.

Tableau 사이트에서 사용자 지정 SMTP 서버를 사용하는 경우, 사이트 관리자에게 회사에서 IP 주소 155.226.128.24/32, 155.226.128.25/32, 155.226.128.26/32 외에도 사이트 설정에 지정된 이메일 및 도메인 값에서 보내는 이메일을 허용하는지 확인해 달라고 요청하십시오.

## 자신 또는 다른 사용자를 위한 구독 설정

Tableau Cloud에서 뷰를 열 때 툴바에 구독 아이콘(![구독 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_icon.png))이 표시되면 해당 뷰나 전체 통합 문서를 구독할 수 있습니다. 통합 문서의 소유자, 적절한 사이트 역할을 가진 프로젝트 리더 또는 관리자인 경우 콘텐츠를 볼 권한이 있는 다른 사용자를 구독할 수 있습니다.

**참고:** Bridge를 사용하여 데이터를 최신 상태로 유지하는 데이터 원본을 사용하는 뷰 또는 통합 문서에는 데이터 새로 고침에서 시작된 구독 이메일이 지원되지 않습니다.

1. 사이트의 탐색 섹션에서 모든 통합 문서 또는 모든 뷰를 선택하거나 구독하려는 뷰가 포함된 프로젝트를 엽니다.
    
    ![콘텐츠 유형 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_content_1a.png)
2. 뷰를 직접 열거나 포함하는 통합 문서를 열어 뷰를 엽니다. 뷰에 적용한 필터는 구독에 반영되지 않습니다. 필터링된 뷰에 사용자 구독을 설정하려면 해당 필터와 함께 사용자 지정 뷰를 저장한 다음 해당 뷰의 사용자 구독을 설정하면 됩니다. 사용자 지정 뷰를 만드는 방법에 대한 자세한 내용은 [사용자 지정 뷰 사용](https://help.tableau.com/current/online/ko-kr/customview.htm)을 참조하십시오.
3. 뷰 툴바에서 보기 > 구독을 선택합니다.
    
    ![Tableau Cloud 툴바의 구독 경로입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_toolbar.png)
4. 구독을 수신할 Tableau 사용자 또는 그룹을 추가합니다. 구독을 수신하려면 사용자에게 **보기** 및 **이미지/PDF 다운로드** 사용 권한이 있어야 합니다.
    
    통합 문서를 소유하는 경우 구독 신청을 선택합니다.
    
    참고: 
    
    - 그룹에 구독을 설정하면 구독이 만들어질 때 각 사용자가 개별적으로 추가됩니다. 나중에 더 많은 사용자가 그룹에 추가되는 경우 이러한 새 사용자가 구독을 수신할 수 있도록 그룹에 구독을 다시 설정해야 합니다. 마찬가지로 나중에 그룹에서 제거된 사용자는 구독하도록 설정된 뷰에 대한 사용 권한이 제거되지 않는 한 구독이 자동으로 제거되지 않습니다.
    - 그룹 집합은 구독할 수 없습니다.
5. 구독 이메일에 현재 뷰를 포함할지, 아니면 전체 통합 문서를 포함할지 여부를 선택합니다. 우선 순위가 높은 정보가 존재하는 경우에만 뷰에 데이터가 포함되는 경우 뷰가 비어 있는 경우 보내지 않음을 선택합니다.
6. 스냅샷 형식(PNG 이미지, PDF 첨부 파일 또는 둘 다)을 선택합니다. Pulse 메트릭은 PNG 스냅샷에 포함되지만 PDF에는 포함되지 않습니다.
    
    - PDF의 경우 받을 용지 크기와 방향을 선택합니다.
        
        ![용지 크기와 방향에 대한 드롭다운 목록이 있는 PDF 형식 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscription_paper.png)
7. 구독 이메일을 쉽게 확인할 수 있도록 제목줄을 사용자 지정하고 메시지를 추가합니다.
    
    **참고:** 구독 메시지를 업데이트하려면 기존 구독을 취소하고 다른 메시지로 새 구독을 만들어야 합니다. 자세한 내용은 [구독 업데이트 또는 구독 취소](#Unsubscribe)를 참조하십시오.
8. 통합 문서가 게시된 연결에서 데이터 추출 하나를 사용하는 경우 빈도를 선택할 수 있습니다.
    
    - 데이터 새로 고침 시: 새로 고침 일정을 실행하여 뷰 또는 통합 문서의 데이터를 새로 고칠 경우에만 보냅니다.
    - 선택된 일정에 따라: 구독 일정을 선택합니다.
9. 빈도가 데이터 새로 고침 시로 설정되지 않은 경우 현재 설정 왼쪽의 드롭다운 화살표를 클릭하여 일정을 선택합니다.
    
    ![일정은 주 5일, 오전 8시입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_options_online_sched.png)
    
    그런 다음 필요할 때마다 구독 이메일을 보내는 사용자 지정 일정을 지정합니다. (서버 부하가 높은 경우 정확한 제공 시기가 달라질 수 있습니다.)
    
    ![월요일부터 금요일까지 오전 9시부터 오후 5시까지 매 시간 반복되도록 구성된 스케줄러입니다.](/tableau/current/ko-kr/online/ko-kr/Img/self_subscribe_topic.png)
    
    표준 시간대를 변경하려면 표준 시간대 링크를 클릭하여 계정 설정 페이지로 이동합니다.
10. 구독을 클릭합니다.

구독 이메일을 받으면 이미지(또는 PDF 구독의 메시지 본문에 있는 링크)를 선택하여 Tableau Cloud에서 뷰나 통합 문서로 가져올 수 있습니다.

## 구독 업데이트 또는 구독 취소

기존 구독을 취소하거나 구독의 형식, 일정, 주제 또는 비어 있는 뷰 모드를 변경할 수 있습니다.

1. 다음 중 하나를 수행하여 Tableau Cloud 계정 설정에 액세스합니다.
    
    - 구독 이메일 하단에 있는 내 구독 관리를 클릭합니다.
        
        ![구독을 관리하기 위한 링크입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_remove.png)
    - Tableau Cloud에 로그인합니다. 페이지 맨 위에서 사용자 아이콘을 선택한 다음 내 콘텐츠를 선택합니다.
        
        ![내 콘텐츠에 대한 옵션이 있는 구독 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/subscribe_remove2.png)
2. 구독을 클릭합니다.
3. 구독 취소하려는 뷰 옆에 있는 확인란을 선택하고 작업을 클릭한 다음 구독 취소를 클릭하거나 변경하려는 구독 옵션을 선택합니다.

## 일시 중단된 구독 다시 시작 또는 삭제

통합 문서 관련 문제 또는 뷰 로드 문제로 인해 구독이 실패하는 경우가 있습니다. 구독이 5회 이상 실패하면 구독이 일시 중단되었다는 내용의 알림 이메일이 전송됩니다. 구독 소유자 또는 관리자는 몇 가지 방법을 사용하여 일시 중단된 구독을 다시 시작할 수 있습니다.

- Tableau 웹 페이지에서 내 콘텐츠 영역의 마지막 업데이트 열에 구독이 일시 중단되었음을 나타내는 아이콘이 나타납니다. ... > 구독 다시 시작을 선택하여 다시 시작합니다.
- 영향을 받는 통합 문서에서 구독 탭의 마지막 업데이트 열에 구독이 일시 중단되었음을 나타내는 아이콘이 나타납니다. ... > 구독 다시 시작을 선택하여 다시 시작합니다.

구독이 다시 작동하게 되면 이메일 알림을 받게 됩니다.

## 참고 항목

Tableau Desktop 및 웹 작성 도움말에서 [구독 설정 변경](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm#change-subscription-settings)을 참조하십시오.

전체 프로젝트 리더 기능을 허용하는 사이트 역할에 대해 알아보려면 Tableau Cloud 도움말에서 [프로젝트 수준 관리](https://help.tableau.com/current/online/ko-kr/projects.htm#project-admin "링크를 선택하면 문서가 새 브라우저 탭에서 열립니다.")를 참조하십시오.