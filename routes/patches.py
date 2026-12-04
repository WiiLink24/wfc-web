from flask import Blueprint, send_from_directory

patches_bp = Blueprint("patches", __name__)


@patches_bp.route("/patches/<path:path>")
def patches(path):
    return send_from_directory("patches", path, as_attachment=True)
