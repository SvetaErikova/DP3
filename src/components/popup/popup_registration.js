

PopupManager.register('popup_about', {
    is_block_scroll: true,
    close_controls: true,
  },   {
    on_open: (popup_element, params) => {

    },
    on_close: (popup_element, params) => {

    }
  }
);

PopupManager.register('popup_service', {
    is_block_scroll: true,
    close_controls: true,
  },
);
PopupManager.register('popup_cookies', {
    is_block_scroll: false,
    close_controls: false,
  },
);
PopupManager.register('popup_menu', {
    is_block_scroll: true,
    close_controls: true,
  },
);

let open_popup_buttons = document.querySelectorAll('[data-openpopup]');

function activatePopupButtons(buttons){
  buttons.forEach(b => {

    b.addEventListener('click', (e)=>{
        PopupManager.open(b.dataset.openpopup);
    })
  });
}

activatePopupButtons(open_popup_buttons)


// window.addEventListener('load', () => {
//   if (sessionStorage.getItem('cookie') !== 'shown' && localStorage.getItem('cookie') !== 'shown') {
//     PopupManager.open('popup_cookies');
//     document.querySelectorAll('[data-accept]').forEach((el) => {
//       el.addEventListener('click', function() {
//         sessionStorage.setItem('cookie', 'shown');
//         localStorage.setItem('cookie', 'shown');
//       });
//     })
//   }
// });
