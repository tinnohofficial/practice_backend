create table users (
    id int primary key auto_increment,
    email varchar(100) not null unique,
    password_hash varchar(200) not null,
    phone_number varchar(20) not null,
    fname varchar(50) not null,
    lname varchar(50) not null,
    role enum('user', 'admin') default 'user'
);

create table listings (
    id int primary key auto_increment,
    title varchar(50) not null,
    department varchar(50) not null,
    location varchar(50) not null,
    salary decimal(10,2) not null
);

create table applications (
    id int primary key auto_increment,
    fname varchar(50) not null,
    lname varchar(50) not null,
    email varchar(50) not null,
    pos_id int not null,
    user_id int not null,
    resume varchar(50) not null,
    foreign key (user_id) references users(id) on delete cascade,
    foreign key (pos_id) references listings(id) on delete cascade,
    created_at timestamp default current_timestamp
);