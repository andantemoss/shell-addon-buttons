'use strict';

const St = imports.gi.St;
const Gio = imports.gi.Gio;
const Main = imports.ui.main;
const Util = imports.misc.util;
// Get local path
const Me = imports.misc.extensionUtils.getCurrentExtension();

let button;

function hibernate_now() {
	// Util.spawnCommandLine("notify-send hello")
	Util.spawnCommandLine("sudo systemctl hibernate")
}

function init() {
    button = new St.Bin({ style_class: 'panel-button',
                          reactive: true,
                          can_focus: true,
                          track_hover: true });
    let icon = new St.Icon ({ style_class: 'system-status-icon',
                      //gicon: new Gio.ThemedIcon({name: 'face-laugh-symbolic'}),
                      gicon: Gio.icon_new_for_string(Me.path + "/icons/hibernate.png"),
                      });
    button.set_child(icon);
    button.connect('button-press-event', hibernate_now);
}

function enable() {
        Main.panel._rightBox.insert_child_at_index(button, 0);
}

function disable() {
        Main.panel._rightBox.remove_child(button);
}
