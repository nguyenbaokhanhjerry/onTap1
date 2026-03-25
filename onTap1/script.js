let danhSachBaiHat = JSON.parse(localStorage.getItem("songs")) || [];

let idDangSua = null;

function renderSongs(list = danhSachBaiHat) {
  let songTable = document.getElementById("songTable");
  songTable.innerHTML = "";

  for (let i = 0; i < list.length; i++) {
    songTable.innerHTML += `
        <tr>
            <td>${list[i].id}</td>
            <td>${list[i].title}</td>
            <td>${list[i].artist}</td>
            <td>
                <button onclick="editSong(${list[i].id})">Sửa</button>
                <button onclick="deleteSong(${list[i].id})">Xóa</button>
            </td>
        </tr>
        `;
  }
}

function handleSubmit() {
  let title = document.getElementById("title").value.trim();
  let artist = document.getElementById("artist").value.trim();

  if (title === "" || artist === "") {
    alert("Không được để trống");
    return;
  }

  if (idDangSua === null) {
    let id = 1;

    if (danhSachBaiHat.length > 0) {
      id = danhSachBaiHat[danhSachBaiHat.length - 1].id + 1;
    }

    let song = {
      id: id,
      title: title,
      artist: artist,
    };

    danhSachBaiHat.push(song);
  } else {
    for (let i = 0; i < danhSachBaiHat.length; i++) {
      if (danhSachBaiHat[i].id === idDangSua) {
        danhSachBaiHat[i].title = title;
        danhSachBaiHat[i].artist = artist;
      }
    }

    idDangSua = null;

    document.getElementById("formTitle").innerText = "🎵 Thêm bài hát";
    document.getElementById("submitBtn").innerText = "Thêm";
  }

  localStorage.setItem("songs", JSON.stringify(danhSachBaiHat));

  document.getElementById("title").value = "";
  document.getElementById("artist").value = "";

  renderSongs();
}

function deleteSong(id) {
  if (confirm("Bạn có chắc muốn xóa không?")) {
    danhSachBaiHat = danhSachBaiHat.filter(function (song) {
      return song.id !== id;
    });

    localStorage.setItem("songs", JSON.stringify(danhSachBaiHat));

    renderSongs();
  }
}

function editSong(id) {
  for (let i = 0; i < danhSachBaiHat.length; i++) {
    if (danhSachBaiHat[i].id === id) {
      document.getElementById("title").value = danhSachBaiHat[i].title;
      document.getElementById("artist").value = danhSachBaiHat[i].artist;

      idDangSua = id;
    }
  }

  document.getElementById("formTitle").innerText = "✏️ Sửa bài hát";
  document.getElementById("submitBtn").innerText = "Cập nhật";
}

function searchSong() {
  let keyword = document.getElementById("search").value.toLowerCase();

  let result = danhSachBaiHat.filter(function (song) {
    return song.title.toLowerCase().includes(keyword);
  });

  renderSongs(result);
}

renderSongs();
