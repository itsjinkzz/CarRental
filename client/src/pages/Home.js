import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import DefaultLayout from "../components/DefaultLayout";
import { getAllCars } from "../redux/actions/carsAction";
import { Row, Col, Divider, DatePicker, Checkbox } from "antd";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import moment from "moment";
import Footer from "./Footer";
import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import Reviews from "../components/Reviews";
const { RangePicker } = DatePicker;

function Home() {
  const { cars } = useSelector((state) => state.carsReducer);
  const { loading } = useSelector((state) => state.alertsReducer);
  const [totalCars, setTotalcars] = useState([]);
  const [from, setFrom] = useState();
  const [to, setTo] = useState();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllCars());
  }, []);
  useEffect(() => {
    setTotalcars(cars);
  }, [cars]);
  function setFilter(values) {
    if (values && values.length > 1) {
      setFrom(moment(values[0]).format("MMM DD yyyy HH"));
      setTo(moment(values[1]).format("MMM DD yyyy HH"));
      
      const selectedFrom = moment(values[0]);
      const selectedTo = moment(values[1]);
      const temp = [];

      for (const car of cars) {
        let isAvailable = true;
        
        if (car.bookedTimeSlots && car.bookedTimeSlots.length > 0) {
          for (const booking of car.bookedTimeSlots) {
            const bookingFrom = moment(booking.from, "MMM DD yyyy HH");
            const bookingTo = moment(booking.to, "MMM DD yyyy HH");

            // Check if there's any overlap
            const hasOverlap = (
              selectedFrom.isBetween(bookingFrom, bookingTo, undefined, "[]") ||
              selectedTo.isBetween(bookingFrom, bookingTo, undefined, "[]") ||
              bookingFrom.isBetween(selectedFrom, selectedTo, undefined, "[]") ||
              bookingTo.isBetween(selectedFrom, selectedTo, undefined, "[]")
            );

            if (hasOverlap) {
              isAvailable = false;
              break;
            }
          }
        }
        
        if (isAvailable) {
          temp.push(car);
        }
      }
      
      setTotalcars(temp);
    } else {
      setTotalcars(cars);
    }
  }
  return (
    <DefaultLayout>
      <HeroSection />
      <Row justify="center" gutter={[24, 16]}>
        {totalCars.map((car) => {
          return (
            <Col xl={5} lg={5} md={8} sm={12} xs={24}>
              <br></br>
              <Link to={`/booking/${car._id}`}>
                <div className="car p-2 box-shadow2 mt-3">
                  <div>
                    <img src={car.image} alt={car.name} className="carimg" />
                  </div>
                  <div className="car-content d-flex align-items-center justify-content-between">
                    <div>
                      <p style={{ fontWeight: "bold", color: "#222f35 " }}>
                        {car.name}
                      </p>
                      <p style={{ color: "#222f35" }}>
                        Rs. {car.rentPerHour} Per Hour /-
                      </p>
                    </div>
                    <div>
                      <button className="btn1 mr-2">
                        <Link to={`/booking/${car._id}`}> Book Now</Link>
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            </Col>
          );
        })}
      </Row>
      <Services />
      <Reviews />
      <Footer />
    </DefaultLayout>
  );
}

export default Home;
