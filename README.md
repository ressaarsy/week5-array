# Week 5 - Array Methods

## Identitas
- **Nama** : Muh. Ressa Arsy Ma'rif
- **NIM**  : F1D022137

---

## Deskripsi Tugas
Tugas ini bertujuan untuk memahami dan mengimplementasikan enam metode penting Array di JavaScript:  
- `map()`
- `filter()`
- `reduce()`
- `find()`
- `some()`
- `every()`

Data yang digunakan adalah **10 kabupaten/kota di Provinsi Nusa Tenggara Barat (NTB)** dalam bentuk singkatan nama daerah:  
`["mataram", "lobar", "loteng", "lotim", "klu", "sumbawa", "ksb", "dompu", "bima", "kobim"]`

---

## Implementasi

### 1. map()
- **Tujuan**: Menambahkan kata `"NTB"` pada setiap nama kabupaten/kota.  
- **Screenshot**:  
  ![Screenshot map](screenshots/map.png)

### 2. filter()
- **Tujuan**: Mengambil hanya kabupaten/kota di Pulau Lombok (`mataram`, `lobar`, `loteng`, `lotim`, `klu`).  
- **Screenshot**:  
  ![Screenshot filter](screenshots/filter.png)

### 3. reduce()
- **Tujuan**: Menghitung total jumlah huruf **"a"** dalam semua nama kabupaten/kota NTB.  
- **Screenshot**:  
  ![Screenshot reduce](screenshots/reduce.png)

### 4. find()
- **Tujuan**: Menemukan kabupaten/kota pertama yang mengandung huruf `"o"`.  
- **Screenshot**:  
  ![Screenshot find](screenshots/find.png)

### 5. some()
- **Tujuan**: Mengecek apakah ada kabupaten/kota dengan singkatan hanya **3 huruf** (`klu`, `ksb`).  
- **Screenshot**:  
  ![Screenshot some](screenshots/some.png)

### 6. every()
- **Tujuan**: Memastikan semua nama kabupaten/kota ditulis dalam huruf kecil (lowercase).  
- **Screenshot**:  
  ![Screenshot every](screenshots/every.png)

---

## Kesimpulan
- `map()` → memodifikasi setiap elemen array, misalnya menambahkan label `"NTB"`.  
- `filter()` → menyaring elemen sesuai kondisi, contohnya hanya daerah di Pulau Lombok.  
- `reduce()` → menghitung total, misalnya jumlah huruf tertentu dari semua elemen.  
- `find()` → mencari elemen pertama yang cocok dengan kondisi.  
- `some()` → memeriksa apakah ada minimal satu elemen sesuai kondisi.  
- `every()` → memastikan semua elemen sesuai kondisi yang ditentukan.  

Metode-metode ini membuat pengolahan data array lebih **ringkas, efisien, dan mudah dipahami**, khususnya untuk data kabupaten/kota NTB.
